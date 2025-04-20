import plotly.express as px
import pandas as pd

# Cargar datos desde TSV en URL
url = "https://storage.googleapis.com/datasets-tfg-imanol/final_combined_with_gridid_v3.csv"
df = pd.read_csv(url)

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

# Mejorar el diseño
fig.update_layout(
    autosize=True,
    height=800,
    margin=dict(l=100, r=100, t=100, b=100),
    xaxis=dict(tickangle=45),
    title_font=dict(size=24)
)

# Guardar como HTML interactivo
fig.write_html("correlation_map.html")