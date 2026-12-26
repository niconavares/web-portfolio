#!/usr/bin/env python3
"""Máscara de tierra firme a 1 grado (360 x 180 bits) para el globo de puntos.

Entrada: ne_10m_admin_0_countries.geojson, de Natural Earth (dominio público).
    python3 tierra.py ne_10m_admin_0_countries.geojson ../public/datos/tierra.bin
Salida: 8.100 bytes. Bit (fila * 360 + columna); fila 0 = 89,5 N, columna 0 = 179,5 O.
"""
import json
import sys

W, H, SUB = 360, 180, 4  # cada celda se decide con SUB x SUB muestras


def anillos(geom):
    polis = [geom["coordinates"]] if geom["type"] == "Polygon" else geom["coordinates"]
    for poli in polis:
        yield from poli


def main(origen, destino):
    filas = H * SUB
    cortes = [[] for _ in range(filas)]
    with open(origen, encoding="utf-8") as fh:
        for pais in json.load(fh)["features"]:
            if not pais.get("geometry"):
                continue
            for anillo in anillos(pais["geometry"]):
                for (x1, y1, *_), (x2, y2, *_) in zip(anillo, anillo[1:]):
                    if y1 == y2:
                        continue
                    if y1 > y2:
                        x1, y1, x2, y2 = x2, y2, x1, y1
                    # filas (de norte a sur) cuya latitud central queda dentro del tramo
                    a = int((90 - y2) * SUB) - 1
                    b = int((90 - y1) * SUB) + 1
                    for f in range(max(0, a), min(filas, b + 1)):
                        lat = 90 - (f + 0.5) / SUB
                        if y1 <= lat < y2:
                            cortes[f].append(x1 + (lat - y1) / (y2 - y1) * (x2 - x1))
    # Las fronteras comunes se cruzan dos veces (salir de un país = entrar en el otro): regla par-impar.
    votos = [[0] * W for _ in range(H)]
    for f, xs in enumerate(cortes):
        xs.sort()
        for a, b in zip(xs[::2], xs[1::2]):
            i0 = max(0, int((a + 180) * SUB + 0.5))
            i1 = min(W * SUB, int((b + 180) * SUB + 0.5))
            for i in range(i0, i1):
                votos[f // SUB][i // SUB] += 1
    bits = bytearray(W * H // 8)
    total = 0
    for r in range(H):
        for c in range(W):
            if votos[r][c] >= SUB * SUB * 0.42:
                k = r * W + c
                bits[k >> 3] |= 1 << (k & 7)
                total += 1
    with open(destino, "wb") as fh:
        fh.write(bits)
    print(total, "celdas de tierra")
    for r in range(8, 150, 4):
        print("".join("#" if bits[(r * W + c) >> 3] >> ((r * W + c) & 7) & 1 else "." for c in range(0, W, 3)))


main(sys.argv[1], sys.argv[2])
