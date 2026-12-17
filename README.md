# Nullscope

[Open the audio comparison tool](https://mwmeyers03.github.io/nullscope/)

Drop in two renders of the same performance. Nullscope estimates delay, gain and polarity, maps the residual across time and frequency, and finds three loud passages to audition. Start with the synthesized Night bus example. Press Space to play, then 1, 2 and 3 to hear A, B and the difference. Drag on the spectrum to loop. An eight-round ABX test lets you check whether you can tell the versions apart.

Audio stays in the browser. Export a 32-bit floating-point difference WAV or a Markdown report. Files must be mono or stereo, 0.25 seconds to five minutes. Conversion uses 48 kHz and alignment searches for a constant offset up to two seconds. Check the estimate with repetitive material or clock drift.

## Run and test

Open index.html in a modern browser. This single file includes the application source, inline worker, demo synthesizer, fonts and font license notices. No server or build step is necessary.

Run `node test.cjs` from this folder to test the embedded alignment engine using generated signals with known gain, delay and polarity.

