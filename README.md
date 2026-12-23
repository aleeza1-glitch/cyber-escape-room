# Cyber Escape Room

A browser-based cyber security game. A virus has locked the system, and you restore it one security node at a time.

## What you practise

- Decoding hexadecimal to ASCII and converting binary to decimal
- Spotting phishing emails and look-alike web addresses
- Choosing strong passwords and avoiding unsafe files
- Picking the right response to restore a compromised system

## Built with

- HTML, CSS and JavaScript (including an animated canvas background)
- A Google Teachable Machine audio model, run with TensorFlow.js speech commands, for the voice unlock

## Run it locally

```bash
git clone https://github.com/aleeza1-glitch/cyber-escape-room.git
cd cyber-escape-room
python -m http.server 8000
```

Open `http://localhost:8000` and allow microphone access for the voice challenge. You need an internet connection to load the model.

## Current status

Work in progress. The camera-based steps (nodes 2 and 3) do not advance yet. Press `3` or `4` on your keyboard to skip past them.

## Author

[Aleeza Farooqui](https://aleeza-farooqui.vercel.app/), Computer Science (Cyber Security) student at London South Bank University.
