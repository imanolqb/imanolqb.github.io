import plotly.express as px
import pandas as pd

# Cargar datos desde CSV en URL
url = "https://storage.googleapis.com/datasets-tfg-imanol/final_combined_with_gridid_v3.csv"
file_path = r"C:\Users\imano\Desktop\4o CARRERA\TFG\cuadernos\final_combined_with_gridid_v3.csv"
df = pd.read_csv(file_path)

# Seleccionar columnas
columns_to_correlate = ['CHL', 'DIATO', 'DINO', 'GREEN', 'HAPTO', 'MICRO',
                        'NANO', 'PICO', 'PROCHLO', 'PROKAR', 'fco2_ave_weighted',
                        'par', 'npp', 'uo', 'vo', 'sea_surface_temperature']

# Calcular correlación
corr_matrix = df[columns_to_correlate].corr()

# Crear mapa de calor interactivo con Plotly
fig = px.imshow(
    corr_matrix,
    text_auto=".2f",
    aspect="auto",
    color_continuous_scale='RdBu',
    range_color=[-1, 1],
    labels=dict(color="Correlación"),
    title="Mapa de calor de correlaciones entre variables",
    x=corr_matrix.columns,
    y=corr_matrix.columns
)

fig.update_layout(
    autosize=True,
    margin=dict(l=20, r=20, t=40, b=20, pad=0), # Márgenes mínimos
    height=600, # Altura inicial
    width=600,  # Ancho inicial
    paper_bgcolor='rgba(0,0,0,0)', # Fondo transparente
    plot_bgcolor='rgba(0,0,0,0)'    # Fondo transparente
)

# Guardar como HTML interactivo
fig.write_html("correlation_map.html")