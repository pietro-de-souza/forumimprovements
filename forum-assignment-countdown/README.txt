Forum Assignment Countdown v1.2

Automatically retrieves each assignment's exact closing time.

On Home ('Assignments Due in the Next 7 Days') and in Assignments, the
extension follows each assignment URL, searches for the exact text:
'Late submissions will not be accepted after ...'
If the fetched HTML is only the Forum app shell, it loads the assignment
in a hidden same-origin frame to let Forum render the page, then reads
the closing date and time. It never asks you to enter the deadline.

The extension reads only assignment pages in Forum. It does not submit,
edit, or modify assignments. It loads up to two hidden pages at a time.
If Forum blocks embedded pages or the deadline cannot be found, it says
'Closing time unavailable' instead of inventing a time.

Timer shows hours/minutes; under one hour also shows seconds.
>7 days black, <=7 days dark green, <=4 days dark yellow,
<=2 days purple with ❗.

Installation: unzip; chrome://extensions; Developer mode;
Load unpacked. For upgrades, replace existing extension files and
click Reload in chrome://extensions, then refresh Forum.

Note: time strings are interpreted in your browser's timezone, as
the displayed text does not explicitly include a timezone.
