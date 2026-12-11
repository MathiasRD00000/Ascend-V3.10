# Future photo-analysis architecture (not implemented in V3.3)

## Current status

Photo analysis is **planned, not active**. V3.3 does not request image access, show an upload control, upload images, store photographs, call an AI service or claim to analyze skin. The `photoAnalysis` state records only the feature's planned/disabled status.

## Suggested integration boundary

When a real service is selected and reviewed, keep it behind a separate adapter rather than coupling it to the guide renderer. A future adapter should expose a narrow contract such as:

- `getAvailability()` — returns whether the feature is enabled in this deployment.
- `requestConsent()` — explains processing, retention, provider access and deletion before any image is selected or transmitted.
- `analyzeSkinImage(file, consentReceipt)` — accepts only a user-selected image and a valid, explicit consent receipt; returns limited, uncertain observations and guide identifiers.
- `deleteImageData(analysisId)` — removes any retained image and associated analysis data where retention exists.

V3.3 does not provide implementations for these methods. A future implementation must fail closed when the service, consent or deletion path is unavailable.

## Privacy and safety gates

1. Image analysis must be optional and initiated by the user.
2. Explain whether processing is local or remote, what is sent, who processes it, how long data is kept and how deletion works before upload.
3. Do not upload or retain an image without explicit consent. Do not use images for training unless a separate, explicit and lawful consent flow is added.
4. Prefer ephemeral processing and minimal retention. Avoid collecting identity, location or unrelated metadata.
5. Limit observations to visible skin-care topics such as visible blemishes, blackheads or irritation. Do not infer identity, health diagnoses, attractiveness, facial value or body quality.
6. Return uncertainty and recommend professional support for persistent, painful or concerning symptoms. Never diagnose from an image.
7. Keep recommendations age-appropriate, non-judgmental and linked to existing guides.
8. Provide an accessible deletion path and document provider-side retention limits honestly.
9. Protect transport and stored data, restrict access, validate file types and sizes, and strip unnecessary metadata before processing.
10. Add tests for refusal, cancelled consent, upload errors, deletion failures and unsupported browsers before enabling the feature.

## Activation rule

Do not add a camera prompt, upload field, fake scan animation or simulated AI results until a real, privacy-reviewed processing service and its consent/deletion behavior are implemented and tested.
