// Convierte el retrato en 11.320 puntos (punteado ponderado: diagrama de Voronoi + relajación de Lloyd).
// Un punto = 100 ataques del servidor trampa, así que el número NO es decorativo: 465+457+123+75+12 mil / 100.
//
//   ffmpeg -i ../nico_cutout.png -vf "scale=700:-2" -pix_fmt rgba -f rawvideo retrato.rgba
//   clang -O3 retrato.c -o retrato && ./retrato retrato.rgba 700 614 ../public/datos/retrato.bin
//
// Salida: 4 bytes por punto -> x (12 bits) · y (12 bits) · luminosidad (8 bits).
#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define N 11320
static double rnd(void) { return (double)rand() / ((double)RAND_MAX + 1.0); }
static double sstep(double a, double b, double x) { double t = (x - a) / (b - a); if (t < 0) t = 0; if (t > 1) t = 1; return t * t * (3 - 2 * t); }

int main(int c, char **v) {
  if (c < 5) { fprintf(stderr, "uso: retrato entrada.rgba ancho alto salida.bin\n"); return 1; }
  int W = atoi(v[2]), H = atoi(v[3]);
  size_t n = (size_t)W * H;
  uint8_t *px = malloc(n * 4);
  FILE *f = fopen(v[1], "rb");
  if (!f || fread(px, 4, n, f) != n) { fprintf(stderr, "no se pudo leer la imagen\n"); return 1; }
  fclose(f);

  double *lum = malloc(n * sizeof *lum), *blur = calloc(n, sizeof *blur), *w = calloc(n, sizeof *w);
  for (size_t i = 0; i < n; i++) lum[i] = (0.30 * px[i * 4] + 0.59 * px[i * 4 + 1] + 0.11 * px[i * 4 + 2]) / 255.0 * (px[i * 4 + 3] / 255.0);

  // Contraste local: gafas, cejas, ojos y barba tienen que leerse con pocos puntos.
  int R = 13;
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
    double s = 0; int k = 0;
    for (int j = -R; j <= R; j += 3) for (int i = -R; i <= R; i += 3) {
      int X = x + i, Y = y + j;
      if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      s += lum[Y * W + X]; k++;
    }
    blur[y * W + x] = s / k;
  }
  for (size_t i = 0; i < n; i++) {
    double a = px[i * 4 + 3] / 255.0;
    if (a < 0.5) { w[i] = 0; continue; }
    double l = lum[i] + 0.85 * (lum[i] - blur[i]);
    l = sstep(0.10, 0.80, l);
    int y = (int)(i / W);
    double hombros = 0.030 * (1 - sstep(0.90, 1.0, (double)y / H)); // la camisa, apenas insinuada
    w[i] = pow(l, 1.55) + hombros;
  }

  // Siembra por rechazo y relajación.
  double *X = malloc(N * sizeof *X), *Y = malloc(N * sizeof *Y), *sx = malloc(N * sizeof *sx), *sy = malloc(N * sizeof *sy), *sw = malloc(N * sizeof *sw);
  srand(16);
  double mx = 0; for (size_t i = 0; i < n; i++) if (w[i] > mx) mx = w[i];
  for (int i = 0; i < N;) {
    double x = rnd() * W, y = rnd() * H;
    if (rnd() * mx < w[(int)y * W + (int)x]) { X[i] = x; Y[i] = y; i++; }
  }
  int G = 6, gw = W / G + 1, gh = H / G + 1;
  int *head = malloc(gw * gh * sizeof *head), *next = malloc(N * sizeof *next);
  for (int it = 0; it < 70; it++) {
    for (int i = 0; i < gw * gh; i++) head[i] = -1;
    for (int i = 0; i < N; i++) { int g = (int)(Y[i] / G) * gw + (int)(X[i] / G); next[i] = head[g]; head[g] = i; sx[i] = sy[i] = sw[i] = 0; }
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
      double ww = w[y * W + x]; if (ww <= 0) continue;
      double qx = x + 0.5, qy = y + 0.5, best = 1e18; int bi = -1, gx = x / G, gy = y / G;
      for (int r = 0; r < 60; r++) {
        if (bi >= 0 && best < (double)((r - 1) * G) * ((r - 1) * G)) break;
        for (int j = gy - r; j <= gy + r; j++) { if (j < 0 || j >= gh) continue;
          for (int i = gx - r; i <= gx + r; i++) { if (i < 0 || i >= gw) continue;
            if (abs(i - gx) != r && abs(j - gy) != r) continue;
            for (int k = head[j * gw + i]; k >= 0; k = next[k]) { double dx = X[k] - qx, dy = Y[k] - qy, d = dx * dx + dy * dy; if (d < best) { best = d; bi = k; } }
          } }
      }
      if (bi >= 0) { sx[bi] += qx * ww; sy[bi] += qy * ww; sw[bi] += ww; }
    }
    for (int i = 0; i < N; i++) if (sw[i] > 0) { X[i] = sx[i] / sw[i]; Y[i] = sy[i] / sw[i]; }
  }

  f = fopen(v[4], "wb");
  for (int i = 0; i < N; i++) {
    int x = (int)lround(X[i] / W * 4095), y = (int)lround(Y[i] / H * 4095);
    int l = (int)lround(255 * fmin(1, w[(int)Y[i] * W + (int)X[i]]));
    uint8_t b[4] = { (uint8_t)(x >> 4), (uint8_t)(((x & 15) << 4) | (y >> 8)), (uint8_t)(y & 255), (uint8_t)l };
    fwrite(b, 1, 4, f);
  }
  fclose(f);
  printf("%d puntos\n", N);
  return 0;
}
