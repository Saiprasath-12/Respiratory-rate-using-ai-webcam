# **App Name**: BreatheEasy Monitor

## Core Features:

- Webcam Capture and Face Blurring: Captures real-time video feed from the laptop webcam, detects faces using OpenCV, and blurs them immediately for privacy.
- Chest ROI Extraction and Motion Tracking: Detects the torso region, extracts the chest ROI, and tracks its motion using optical flow techniques.
- Respiratory Rate Estimation (Optical Flow): Estimates the respiratory rate based on chest motion, using Lucas-Kanade optical flow on selected feature points.
- Respiratory Rate Estimation (Deep Learning): Refines respiratory rate estimation using a CNN-LSTM model to reduce noise and improve accuracy.
- Ensemble RR Fusion: Ensemble of RR signals from optical flow and deep learning to increase estimation accuracy. Uses fusion approach, with optical flow as main tool and the deep learning signal as noise filter.
- Real-time Dashboard: Displays live respiratory rate (RR) data, a trend graph, and critical alerts in a simple, ICU-style dashboard.
- Anonymized RR Data Storage: Stores only anonymized respiratory rate (RR), timestamp, and confidence values in Firestore for historical tracking and analysis.

## Style Guidelines:

- Primary color: Calming blue (#77B5FE), inspired by the need for a calm ICU environment. It evokes trust, peace, and serenity, counteracting patient stress.
- Background color: Very light blue (#E6F3FF) to ensure sufficient contrast.
- Accent color: Soft lavender (#B19CD9) to create distinction.
- Body and headline font: 'PT Sans', a humanist sans-serif font that is modern but still offers some warmth; suitable for both headlines and body text.
- Code font: 'Source Code Pro' for displaying code snippets.
- Simple, single-screen dashboard layout with a live video feed (blurred face and chest box), large RR number, trend graph, and small insights text.
- Minimal use of icons, focusing on clear data visualization rather than visual clutter.
- Subtle animations for updating RR values and trend graph.