import plotly.express as px
import pandas as pd

# Cargar datos
url = "https://storage.googleapis.com/datasets-tfg-imanol/final_combined_with_gridid_v3.csv"
file_path = r"C:\Users\imano\Desktop\4o CARRERA\TFG\cuadernos\final_combined_with_gridid_v3.csv"
df = pd.read_csv(file_path)

# Procesamiento de datos
if 'time' in df.columns:
    df['time'] = pd.to_datetime(df['time'])

groups = ['DIATO', 'DINO', 'GREEN', 'HAPTO', 'MICRO', 'NANO', 'PICO']
available_groups = [col for col in groups if col in df.columns]

comp_df = df.groupby('time')[available_groups].mean()
comp_df = comp_df.div(comp_df.sum(axis=1), axis=0).reset_index()

# Crear gráfico de área apilada con Plotly
fig = px.area(comp_df,
              x='time',
              y=available_groups,
              title='Composición relativa de grupos fitoplanctónicos',
              labels={'value': 'Proporción', 'time': 'Fecha'},
              color_discrete_sequence=px.colors.qualitative.Safe)

# Personalizar diseño
fig.update_layout(
    autosize=True,
    height=600,
    margin=dict(l=50, r=50, t=80, b=50),
    legend=dict(
        title='Grupo',
        yanchor="top",
        y=1,
        xanchor="left",
        x=1.02
    ),
    xaxis=dict(
        gridcolor='rgba(0,0,0,0.1)'
    ),
    yaxis=dict(
        gridcolor='rgba(0,0,0,0.1)'
    ),
    plot_bgcolor='rgba(0,0,0,0)',
    paper_bgcolor='rgba(0,0,0,0)'
)

# Guardar como HTML
fig.write_html("phytoplankton_composition.html")