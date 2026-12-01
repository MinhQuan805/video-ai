# paper-remocn-v7-smooth

Motion-only follow-up to v6. All body scene ranges, text, geometry, hooks, captions and audio settings remain unchanged.

- Custom paper motion uses a quintic curve with zero endpoint velocity and acceleration, replacing abruptly starting ease-out travel.
- Paper entrances take 24 frames. Search strips trail each other by three frames and settle before the scene ends.
- Pointer follows a curved approach, arrives at frame 82, presses at 84–90 and releases as the page opens at 90.
- Brand color blends continuously rather than switching on the first highlight frame.
- Body stage opacity uses eased ten-frame entry and nine-frame exit.
- Source-synthesis time uses a monotone Hermite clock: exact semantic anchors, continuous speed, fractional frames. Removes frame rounding and piecewise rate jumps.

TypeScript and ESLint pass. qa/motion-v7.json executes the actual motion module and checks monotonicity, exact anchors and velocity continuity. Existing font/geometry/audio findings are inherited from v6 with unchanged content and source settings. At least six frames remain after the latest custom motion before the exit fade. Visual smoothness and pixel quality remain pending until approved rendering/playback; no composition still or video was rendered.
