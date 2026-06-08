# -*- coding: utf-8 -*-
"""
Alerta Violeta - Rutina de analítica de datos (académico)
Simula, limpia, transforma y genera 5 gráficas + resumen JSON
para integración con el dashboard React (public/analytics/).
"""

import json
import os
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

# Rutas del proyecto
BASE = Path(__file__).resolve().parent
CARPETA_SALIDA = BASE / "output"
CARPETA_PUBLICA = BASE.parent / "public" / "analytics"

# Estilo visual violeta (feminista, moderno)
COLOR_PRIMARIO = "#7c52b8"
COLOR_SECUNDARIO = "#a98fe0"
COLOR_ACENTO = "#3b1f62"
plt.rcParams["font.family"] = "DejaVu Sans"
plt.rcParams["axes.spines.top"] = False
plt.rcParams["axes.spines.right"] = False


def simular_datos(cantidad: int = 200) -> pd.DataFrame:
    """Genera un DataFrame simulado con la estructura del sistema."""
    np.random.seed(42)

    tipos = ["Fisica", "Psicologica", "Sexual", "Economica", "Acoso", "Otra"]
    ciudades = ["Medellín", "Bello", "Envigado", "Itagüí"]
    zonas = ["Comuna 13", "Centro", "Laureles", "Bello Norte", "Envigado"]
    profesionales = ["Dra. Laura Gómez", "Abg. Carolina Ruiz", "Trab. Social Patricia M."]

    datos = {
        "tipo_violencia": np.random.choice(tipos, cantidad, p=[0.15, 0.3, 0.1, 0.15, 0.2, 0.1]),
        # Para cubrir todas las etapas de vida del análisis
        "edad_usuaria": np.random.randint(0, 86, cantidad),
        "hora_emergencia": np.random.randint(0, 24, cantidad),
        "zona_insegura": np.random.choice(zonas, cantidad),
        "ciudad": np.random.choice(ciudades, cantidad),
        "profesional": np.random.choice(profesionales, cantidad),
        "estado_cita": np.random.choice(
            ["Pendiente", "Confirmada", "Cancelada", "Finalizada"], cantidad
        ),
        "es_emergencia": np.random.choice([0, 1], cantidad, p=[0.75, 0.25]),
    }

    return pd.DataFrame(datos)


def limpiar_datos(df: pd.DataFrame) -> pd.DataFrame:
    """Elimina nulos, duplicados y valores fuera de rango."""
    df = df.copy()
    df = df.dropna()
    df = df.drop_duplicates()
    df = df[df["edad_usuaria"].between(0, 110)]
    df.loc[df["hora_emergencia"] > 23, "hora_emergencia"] = 23
    return df


def describir_datos(df: pd.DataFrame) -> dict:
    """Estadística descriptiva para la sustentación."""
    return {
        "total_registros": int(len(df)),
        "edad_promedio": round(float(df["edad_usuaria"].mean()), 1),
        "emergencias": int(df["es_emergencia"].sum()),
        "tipo_mas_frecuente": df["tipo_violencia"].mode().iloc[0],
    }


def _dict_claves_texto(serie) -> dict:
    """Convierte índices (p. ej. Interval de pandas) a str para JSON."""
    return {str(clave): int(valor) for clave, valor in serie.items()}


def transformar_para_graficas(df: pd.DataFrame) -> dict:
    """Agrupa y filtra datos para cada gráfica del dashboard."""
    solo_emergencias = df[df["es_emergencia"] == 1]

    # Rangos etarios (académico, con enfoque VBG)
    # Infancia (0-11)
    # Adolescencia (12-17)
    # Juventud (18-28) Ley 1622 de 2013
    # Adultez (29-59)
    # Persona Mayor (60+)
    def _rango_edad(e: int) -> str:
        if e <= 11:
            return "Infancia (0–11)"
        if e <= 17:
            return "Adolescencia (12–17)"
        if e <= 28:
            return "Juventud (18–28)"
        if e <= 59:
            return "Adultez (29–59)"
        return "Persona Mayor (60+)"

    edades = (
        df["edad_usuaria"]
        .astype(int)
        .apply(_rango_edad)
        .value_counts()
        .reindex(
            [
                "Infancia (0–11)",
                "Adolescencia (12–17)",
                "Juventud (18–28)",
                "Adultez (29–59)",
                "Persona Mayor (60+)",
            ],
            fill_value=0,
        )
        .astype(int)
        .to_dict()
    )

    return {
        "tipos_violencia": df["tipo_violencia"].value_counts().astype(int).to_dict(),
        "edades": edades,
        "horarios_emergencias": _dict_claves_texto(
            solo_emergencias["hora_emergencia"].value_counts().sort_index()
        ),
        "zonas_inseguras": df["zona_insegura"].value_counts().head(8).astype(int).to_dict(),
        "citas_por_profesional": df.groupby("profesional")["estado_cita"]
        .count()
        .astype(int)
        .to_dict(),
    }


def guardar_grafica(fig, nombre_archivo: str) -> None:
    """Guarda PNG en output/ y referencia en JSON."""
    CARPETA_SALIDA.mkdir(parents=True, exist_ok=True)
    ruta = CARPETA_SALIDA / nombre_archivo
    fig.savefig(ruta, dpi=120, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def grafica_tipos_violencia(datos: dict) -> None:
    etiquetas = list(datos.keys())
    valores = list(datos.values())
    fig, ax = plt.subplots(figsize=(8, 5))
    colores = [COLOR_PRIMARIO, COLOR_SECUNDARIO, COLOR_ACENTO, "#c4b5fd", "#ddd6fe", "#ede9fe"]
    ax.bar(etiquetas, valores, color=colores[: len(valores)])
    ax.set_title("Tipos de violencia reportados", fontsize=14, color=COLOR_ACENTO)
    ax.set_ylabel("Cantidad")
    plt.xticks(rotation=25, ha="right")
    guardar_grafica(fig, "01_tipos_violencia.png")


def grafica_edades(datos: dict) -> None:
    etiquetas = [str(k) for k in datos.keys()]
    valores = list(datos.values())
    fig, ax = plt.subplots(figsize=(8, 5))
    ax.barh(etiquetas, valores, color=COLOR_SECUNDARIO)
    ax.set_title("Distribución de edades de usuarias", fontsize=14, color=COLOR_ACENTO)
    ax.set_xlabel("Cantidad")
    guardar_grafica(fig, "02_edades_usuarias.png")


def grafica_horarios(datos: dict) -> None:
    horas = sorted(datos.keys())
    valores = [datos[h] for h in horas]
    fig, ax = plt.subplots(figsize=(9, 5))
    ax.plot(horas, valores, marker="o", color=COLOR_PRIMARIO, linewidth=2)
    ax.fill_between(horas, valores, alpha=0.2, color=COLOR_SECUNDARIO)
    # Resaltar franja crítica (>= 22:00)
    ax.axvspan(22, 24, color="#ef4444", alpha=0.10)
    ax.text(22.05, max(valores) * 0.95 if max(valores) > 0 else 1, "≥ 10 p.m.", color="#991b1b")
    ax.set_title("Horarios de emergencias", fontsize=14, color=COLOR_ACENTO)
    ax.set_xlabel("Hora del día")
    ax.set_ylabel("Cantidad")
    guardar_grafica(fig, "03_horarios_emergencias.png")


def grafica_zonas(datos: dict) -> None:
    fig, ax = plt.subplots(figsize=(8, 5))
    ax.barh(list(datos.keys()), list(datos.values()), color=COLOR_ACENTO)
    ax.set_title("Zonas inseguras con más reportes", fontsize=14, color=COLOR_ACENTO)
    ax.invert_yaxis()
    guardar_grafica(fig, "04_zonas_inseguras.png")


def grafica_citas_profesionales(datos: dict) -> None:
    fig, ax = plt.subplots(figsize=(7, 7))
    ax.pie(
        datos.values(),
        labels=datos.keys(),
        autopct="%1.1f%%",
        colors=[COLOR_PRIMARIO, COLOR_SECUNDARIO, "#c4b5fd"],
        startangle=140,
    )
    ax.set_title("Distribución de citas por profesional", fontsize=14, color=COLOR_ACENTO)
    guardar_grafica(fig, "05_citas_profesionales.png")


def exportar_resumen_json(resumen: dict, series: dict) -> None:
    """Exporta JSON para Recharts en el frontend."""
    payload = {
        "generado": pd.Timestamp.now().isoformat(),
        "estadisticas": resumen,
        "graficas": series,
        "imagenes": [
            "01_tipos_violencia.png",
            "02_edades_usuarias.png",
            "03_horarios_emergencias.png",
            "04_zonas_inseguras.png",
            "05_citas_profesionales.png",
        ],
    }

    CARPETA_SALIDA.mkdir(parents=True, exist_ok=True)
    CARPETA_PUBLICA.mkdir(parents=True, exist_ok=True)

    with open(CARPETA_SALIDA / "resumen.json", "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    with open(CARPETA_PUBLICA / "resumen.json", "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)


def main() -> None:
    print("=== Alerta Violeta - Analítica ===")

    df_crudo = simular_datos(250)
    print(f"Registros simulados: {len(df_crudo)}")

    df_limpio = limpiar_datos(df_crudo)
    print(f"Registros después de limpieza: {len(df_limpio)}")

    resumen = describir_datos(df_limpio)
    print("Descripción:", resumen)

    # Filtro de ejemplo académico
    df_medellin = df_limpio[df_limpio["ciudad"] == "Medellín"]
    print(f"Registros filtrados (Medellín): {len(df_medellin)}")

    series = transformar_para_graficas(df_limpio)

    grafica_tipos_violencia(series["tipos_violencia"])
    grafica_edades(series["edades"])
    grafica_horarios(series["horarios_emergencias"])
    grafica_zonas(series["zonas_inseguras"])
    grafica_citas_profesionales(series["citas_por_profesional"])

    exportar_resumen_json(resumen, series)
    print(f"Listo. JSON en: {CARPETA_PUBLICA / 'resumen.json'}")


if __name__ == "__main__":
    main()
