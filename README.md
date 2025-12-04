# MyDJMixer — Portable EXE + resources (Variant B)

This project is configured to build a portable Windows executable (single EXE + resources folder).
It includes:
- Electron app (embedded Express server for audio processing)
- ffmpeg-static (bundled ffmpeg binary)
- GitHub Actions workflow to build a portable EXE

## How to get the portable EXE (no local installs required)
1. Create a new GitHub repository.
2. Upload (push) the contents of this folder to the repository's `main` branch.
3. The included GitHub Actions workflow will run and produce a portable EXE artifact named `MyDJMixerportable.exe`.
4. Download the artifact from the Actions run and extract/run it. The portable EXE will run together with resources folder.

## Local test (if you have Node.js)
- `npm install`
- `npm start`

## Notes
- The app uses `ffmpeg-static` so you don't need to install FFmpeg.
- High-quality rubberband time-stretching isn't bundled. For production builds you can modify the workflow to include a rubberband binary.

