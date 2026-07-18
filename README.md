# Downtube

Baixa vídeos do YouTube via link com qualidade mínima de 720p.

## Requisitos

- Node.js 18+
- [yt-dlp](https://github.com/yt-dlp/yt-dlp) instalado globalmente

```bash
pipx install yt-dlp
```

## Instalação

```bash
npm install
```

## Uso

```bash
node index.js "https://youtube.com/watch?v=..."
```

O vídeo será salvo como `video-<timestamp>.mp4` na pasta atual.
