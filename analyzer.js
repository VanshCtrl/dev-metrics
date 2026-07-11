/**
 * DEV_METRICS - High Performance Lexical Analysis Module
 * Handles raw character distributions, structural string segment arrays, and flow rates.
 */

function runMetricsPipeline() {
    const inputField = document.getElementById("payload-input");
    const rawText = inputField.value;

    // Target elements
    const charTarget = document.getElementById("meta-chars");
    const wordTarget = document.getElementById("meta-words");
    const lineTarget = document.getElementById("meta-lines");
    const timeTarget = document.getElementById("meta-time");
    const densityTarget = document.getElementById("density-matrix");

    // Execution Routine A: Structural Computations
    const totalChars = rawText.length;
    charTarget.innerText = totalChars;

    // Clean word parsing routine utilizing blank character trimming filters
    const wordsArray = rawText.trim().split(/\s+/).filter(token => token.length > 0);
    const totalWords = wordsArray.length;
    wordTarget.innerText = totalWords;

    // Compute paragraphs based on structural carriage breaks
    const totalParagraphs = rawText.length > 0 ? rawText.split(/\n+/).filter(p => p.trim().length > 0).length : 0;
    lineTarget.innerText = totalParagraphs;

    // Estimated read processing time based on an industry baseline of 200 WPM
    const calculatedMinutes = totalWords / 200;
    const calculatedSeconds = Math.ceil(calculatedMinutes * 60);
    timeTarget.innerText = totalWords > 0 ? `${calculatedSeconds}s` : "0s";

    // Execution Routine B: Character Distribution Processing Matrix
    if (totalChars === 0) {
        densityTarget.innerHTML = `<div style="color: #6b7280; font-style: italic;">Awaiting string evaluation payloads...</div>`;
        return;
    }

    const frequencyMap = {};

    // Map character frequencies
    for (let i = 0; i < rawText.length; i++) {
        const char = rawText[i];
        frequencyMap[char] = (frequencyMap[char] || 0) + 1;
    }

    // Sort mappings down to an explicit high-to-low vector map
    const sortedDistribution = Object.entries(frequencyMap).sort((a, b) => b[1] - a[1]);

    let htmlBuffer = "";
    // Limit execution view grid to the top 8 frequent character blocks
    const processingLimit = Math.min(sortedDistribution.length, 8);

    for (let idx = 0; idx < processingLimit; idx++) {
        const [character, count] = sortedDistribution[idx];
        const percentageRatio = ((count / totalChars) * 100).toFixed(1);

        // Make space rendering easily readable in layout
        let labelDisplay = character === " " ? "[Space]" : character === "\n" ? "[Enter]" : character;

        htmlBuffer += `
            <div class="density-row">
                <span><span>${labelDisplay}</span> <span style="color: #6b7280;">(${count}x)</span></span>
                <span style="color: #3b82f6;">${percentageRatio}%</span>
            </div>
        `;
    }

    densityTarget.innerHTML = htmlBuffer;
}
