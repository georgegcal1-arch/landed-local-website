---
name: Booking presentation
description: Intentional mobile header behavior and the booking calendar's time-zone requirement.
---

Keep the header booking button hidden below 768px, even when updating the shared booking wording. The phone header retains its logo and phone link.

**Why:** The user explicitly confirmed keeping it hidden rather than introducing a second row during the booking-copy update.

**How to apply:** Do not infer that a shared button-label update authorizes showing a mobile header button.

The booking calendar must retain a visible, changeable time-zone selector when its event-details panel is hidden.

**Why:** The user said prospects book from all over the country.

**How to apply:** Preserve the separate time-zone selector when adjusting the calendar presentation; keep the details panel if the provider cannot retain that choice.

Preparation ticks must remain browser-local; do not submit them or add analytics for them.

**Why:** The user explicitly excluded preparation data submission and analytics from the booking refresh.

**How to apply:** Treat the checklist as a private preparation aid, not lead data or a conversion event.
