import plotly.graph_objects as go
import xarray as xr
import numpy as np
import pandas as pd
from plotly.subplots import make_subplots

# Configuración inicial
file_path = r"C:\Users\imano\Desktop\4o CARRERA\TFG\cuadernos\final_combined_with_gridid_v3.nc"
ds = xr.open_dataset(file_path)
available_dates = pd.to_datetime(ds['time'].values).strftime('%Y-%m-%d').tolist()
available_variables = list(ds.data_vars.keys())

# Rangos y configuraciones específicas por variable
variable_config = {
    'CHL': {'vmin': 0.01, 'vmax': 10, 'cmap': 'algae', 'log': True, 'units': 'mg/m³'},
    'DIATO': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'DINO': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'GREEN': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'HAPTO': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'MICRO': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'NANO': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'PICO': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'PROCHLO': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'PROKAR': {'vmin': 0.01, 'vmax': 1, 'cmap': 'viridis', 'log': True, 'units': 'mg/m³'},
    'fco2_ave_weighted': {'vmin': 300, 'vmax': 500, 'cmap': 'thermal', 'log': False, 'units': 'µatm'},
    'par': {'vmin': 0, 'vmax': 50, 'cmap': 'solar', 'log': False, 'units': 'µmol photons/m²/s'},
    'npp': {'vmin': 0, 'vmax': 1000, 'cmap': 'algae', 'log': False, 'units': 'mg C/m²/day'},
    'uo': {'vmin': -1, 'vmax': 1, 'cmap': 'balance', 'log': False, 'units': 'm/s'},
    'vo': {'vmin': -1, 'vmax': 1, 'cmap': 'balance', 'log': False, 'units': 'm/s'},
    'sea_surface_temperature': {'vmin': 18, 'vmax': 30, 'cmap': 'thermal', 'log': False, 'units': '°C'},
}

# Función para crear el mapa interactivo
def create_interactive_map(variable, date, vmin, vmax, cmap, n_divisions):
    # Seleccionar datos
    data = ds[variable].sel(time=date, method='nearest')
    lons = ds['longitude']
    lats = ds['latitude']

    # Crear figura
    fig = go.Figure()

    # Configuración del mapa base
    fig.update_geos(
        projection_type="natural earth",
        coastlinecolor="Black",
        showocean=True,
        oceancolor="LightBlue",
        showland=True,
        landcolor="WhiteSmoke",
        lataxis_showgrid=True,
        lonaxis_showgrid=True
    )

    # Añadir datos al mapa
    fig.add_trace(go.Scattergeo(
        lon=lons.values.flatten(),
        lat=lats.values.flatten(),
        text=data.values.flatten(),
        marker=dict(
            size=8,
            color=data.values.flatten(),
            colorscale=cmap,
            cmin=vmin,
            cmax=vmax,
            colorbar=dict(
                title=f"{variable} ({variable_config[variable]['units']})",
                titleside="right",
                thickness=15,
                len=0.6,
                tickvals=np.linspace(vmin, vmax, n_divisions),
                ticktext=[f"{x:.2f}" for x in np.linspace(vmin, vmax, n_divisions)]
            ),
            showscale=True
        ),
        mode='markers',
        name=variable
    ))

    # Configuración del layout
    fig.update_layout(
        title=f"{variable} en {date}",
        margin={"r":0,"t":40,"l":0,"b":0},
        geo=dict(
            center=dict(lon=np.mean(lons.values), lat=np.mean(lats.values)),
            projection_scale=1.5
        ),
        autosize=True,
        height=700
    )

    return fig

# Función para generar el HTML completo con controles
def generate_interactive_html():
    html_template = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Visualización de Datos Oceánicos</title>
        <script src="https://cdn.plot.ly/plotly-latest.min.js"></script>
        <style>
            body {{ font-family: Arial, sans-serif; margin: 20px; }}
            .control-panel {{
                background: #f5f5f5;
                padding: 15px;
                border-radius: 8px;
                margin-bottom: 20px;
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
            }}
            .control-group {{ margin-bottom: 10px; }}
            label {{ display: block; margin-bottom: 5px; font-weight: bold; }}
            select, input {{ width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd; }}
            #map-container {{ width: 100%; height: 700px; }}
        </style>
    </head>
    <body>
        <h1>Visualización Interactiva de Datos Oceánicos</h1>
        
        <div class="control-panel">
            <div class="control-group">
                <label for="variable-select">Variable:</label>
                <select id="variable-select" onchange="updateControls()">
                    {variable_options}
                </select>
            </div>
            
            <div class="control-group">
                <label for="date-select">Fecha:</label>
                <select id="date-select">
                    {date_options}
                </select>
            </div>
            
            <div class="control-group">
                <label for="vmin-slider">Valor mínimo:</label>
                <input type="range" id="vmin-slider" min="0" max="10" step="0.01" value="0.01" oninput="updateVminValue()">
                <span id="vmin-value">0.01</span>
            </div>
            
            <div class="control-group">
                <label for="vmax-slider">Valor máximo:</label>
                <input type="range" id="vmax-slider" min="1" max="20" step="0.1" value="10" oninput="updateVmaxValue()">
                <span id="vmax-value">10</span>
            </div>
            
            <div class="control-group">
                <label for="cmap-select">Mapa de color:</label>
                <select id="cmap-select">
                    <option value="algae">Algas</option>
                    <option value="thermal">Térmico</option>
                    <option value="viridis">Viridis</option>
                    <option value="plasma">Plasma</option>
                    <option value="balance">Balance</option>
                    <option value="solar">Solar</option>
                </select>
            </div>
            
            <div class="control-group">
                <label for="divisions-select">Divisiones colorbar:</label>
                <select id="divisions-select">
                    <option value="5">5</option>
                    <option value="7">7</option>
                    <option value="10">10</option>
                </select>
            </div>
            
            <button onclick="updateMap()">Actualizar Mapa</button>
        </div>
        
        <div id="map-container"></div>
        
        <script>
            // Datos disponibles
            const variableConfig = {variable_config_json};
            const availableDates = {available_dates_json};
            
            // Función para actualizar controles según la variable seleccionada
            function updateControls() {{
                const variable = document.getElementById('variable-select').value;
                const config = variableConfig[variable];
                
                document.getElementById('vmin-slider').min = config.vmin * 0.5;
                document.getElementById('vmin-slider').max = config.vmax * 0.8;
                document.getElementById('vmin-slider').value = config.vmin;
                document.getElementById('vmin-value').innerText = config.vmin;
                
                document.getElementById('vmax-slider').min = config.vmin * 1.2;
                document.getElementById('vmax-slider').max = config.vmax * 1.5;
                document.getElementById('vmax-slider').value = config.vmax;
                document.getElementById('vmax-value').innerText = config.vmax;
                
                document.getElementById('cmap-select').value = config.cmap;
            }}
            
            // Funciones para actualizar valores mostrados
            function updateVminValue() {{
                document.getElementById('vmin-value').innerText = document.getElementById('vmin-slider').value;
            }}
            
            function updateVmaxValue() {{
                document.getElementById('vmax-value').innerText = document.getElementById('vmax-slider').value;
            }}
            
            // Función para actualizar el mapa
            function updateMap() {{
                const variable = document.getElementById('variable-select').value;
                const date = document.getElementById('date-select').value;
                const vmin = parseFloat(document.getElementById('vmin-slider').value);
                const vmax = parseFloat(document.getElementById('vmax-slider').value);
                const cmap = document.getElementById('cmap-select').value;
                const divisions = parseInt(document.getElementById('divisions-select').value);
                
                // Configuración del gráfico (simulada)
                const data = {{
                    lon: [-70, -60, -50, -40, -30],
                    lat: [20, 25, 30, 35, 40],
                    z: [vmin + (vmax-vmin)*Math.random(), 
                        vmin + (vmax-vmin)*Math.random(),
                        vmin + (vmax-vmin)*Math.random(),
                        vmin + (vmax-vmin)*Math.random(),
                        vmin + (vmax-vmin)*Math.random()]
                }};
                
                const layout = {{
                    title: `${{variable}} en ${{date}}`,
                    geo: {{
                        scope: 'world',
                        projection: {{ type: 'natural earth' }},
                        showcoastlines: true,
                        coastlinecolor: 'Black',
                        showocean: true,
                        oceancolor: 'LightBlue',
                        showland: true,
                        landcolor: 'WhiteSmoke'
                    }},
                    margin: {{"r":0,"t":40,"l":0,"b":0}}
                }};
                
                const config = {{
                    displayModeBar: true,
                    scrollZoom: true
                }};
                
                // En una implementación real, aquí harías una llamada a tu backend
                // o generarías el gráfico con los datos reales
                console.log(`Actualizando mapa con: ${{variable}}, ${{date}}, ${{vmin}}-${{vmax}}, ${{cmap}}, ${{divisions}} divisiones`);
                
                // Ejemplo de gráfico con datos simulados
                Plotly.newPlot('map-container', [{{
                    type: 'scattergeo',
                    lon: data.lon,
                    lat: data.lat,
                    text: data.z.map(z => z.toFixed(2)),
                    marker: {{
                        size: 12,
                        color: data.z,
                        colorscale: cmap,
                        cmin: vmin,
                        cmax: vmax,
                        colorbar: {{
                            title: `${{variable}} (${{variableConfig[variable].units}})`
                        }},
                        showscale: true
                    }},
                    mode: 'markers'
                }}], layout, config);
            }}
            
            // Inicializar controles y mapa
            document.addEventListener('DOMContentLoaded', function() {{
                updateControls();
                updateMap();
            }});
        </script>
    </body>
    </html>
    """

    # Generar opciones para los selectores
    variable_options = "\n".join(
        f'<option value="{var}">{var} ({variable_config[var]["units"]})</option>'
        for var in available_variables if var in variable_config
    )

    date_options = "\n".join(
        f'<option value="{date}">{date}</option>'
        for date in available_dates[:50]  # Limitar a 50 fechas para el ejemplo
    )

    # Convertir configuraciones a JSON para JavaScript
    variable_config_js = {
        var: {
            'vmin': cfg['vmin'],
            'vmax': cfg['vmax'],
            'cmap': cfg['cmap'],
            'units': cfg['units']
        }
        for var, cfg in variable_config.items()
    }

    # Reemplazar placeholders en la plantilla
    html_content = html_template.format(
        variable_options=variable_options,
        date_options=date_options,
        variable_config_json=variable_config_js,
        available_dates_json=available_dates[:50]  # Limitar a 50 fechas
    )

    # Guardar el archivo HTML
    with open("interactive_ocean_map.html", "w") as f:
        f.write(html_content)

    print("Archivo HTML generado exitosamente!")

# Generar el archivo HTML interactivo
generate_interactive_html()