# Skyward Tower website

Public game introduction in Korean at the root and English at `en/`. GitHub Pages serves the static files from the site repository's main branch.

Run `python3 -m http.server 8767` from this directory for a local preview. Both pages use the same stylesheet, media, and player controls.

The tower and three environments are existing Unity captures. The featured 40-second film, Lift Your Eyes, uses staged Unity camera takes and the original Up_03 soundtrack with workshop foley. It has a poster and a caption track for each language. Six character images come from the game's character selection artwork.

The `#trailer` section presents the three-minute gameplay trailer directly below the crew on both homepages. Its web edition is a 720p/30 fps H.264 MP4 with AAC audio and fast-start metadata, derived from the 1080p/60 fps master. The player loads no video until requested, supports native controls and fullscreen, and shows a Korean subtitle track by default on the Korean homepage. The English homepage uses the English captions embedded in the video. Playing either film pauses the other. Existing page sections and the original intro remain in place.
