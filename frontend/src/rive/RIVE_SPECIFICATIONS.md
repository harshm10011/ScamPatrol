# CYBER SCAM CITY — RIVE INTERACTION & STATE MACHINE SPECIFICATIONS

This specification defines the 10 interactive Rive state machines, inputs, triggers, and animation states authored for the **Cyber Scam City** educational game world.

---

## 1. Player Mayor / Scam Slayer Avatar
- **Artboard:** `MayorAvatar` (Size: 200x200, Viewport: Center)
- **State Machine:** `MayorStateMachine`
- **Inputs & Types:**
  - `isWalking` (Boolean): `true` when moving along roads, `false` when stationary.
  - `walkSpeed` (Number): 0.5 (stroll) to 2.0 (sprint).
  - `triggerInvestigate` (Trigger): Fires when entering a building perimeter or waypoint.
  - `facingDirection` (Number): 0: North-East, 1: South-East, 2: South-West, 3: North-West.
- **States & Transitions:**
  - `Idle`: Subtle breathing animation with cape swaying in the breeze.
  - `Walk`: Dynamic 2:1 isometric stride, alternating leg swings, cape billowing behind.
  - `Investigate`: Avatar stops, pulls out magnifying glass or digital scanner, speech bubble `!` pops up overhead.
  - `Celebrate`: Fist pump and spin upon completing a scam incident.

---

## 2. NPC Citizen Interactions
- **Artboard:** `CitizenNPC` (Size: 150x150)
- **State Machine:** `CitizenStateMachine`
- **Inputs & Types:**
  - `isApproached` (Boolean): Proximity trigger when avatar enters 2-tile radius.
  - `mood` (Number): 0 = Calm/Browsing, 1 = Suspicious, 2 = Panicked (Target of active scam).
  - `talkTrigger` (Trigger): Initiates dialogue balloon.
- **States & Transitions:**
  - `Wander`: Casual stroll along sidewalks and plaza tiles.
  - `Greeting`: Waves hand with speech bubble "Can you check this SMS?".
  - `Warning`: Red exclamation marks flutter as citizen shows spoofed caller screen.

---

## 3. Building Selection & Elevation Animation
- **Artboard:** `BuildingSelection` (Size: 400x400)
- **State Machine:** `BuildingSelectSM`
- **Inputs & Types:**
  - `isHovered` (Boolean): Mouse pointer over building footprint.
  - `isSelected` (Boolean): Player clicks to inspect.
  - `threatLevel` (Number): 1 = Rookie (Blue), 2 = Intermediate (Yellow), 3 = Advanced (Orange), 4 = Boss (Purple).
- **States & Transitions:**
  - `Default`: Ground-level building with subtle shadow.
  - `Hovered`: Cyan target ring expands with 10% elevation bounce.
  - `Selected`: Golden comic halo illuminates, 4px dashed border rotates around base.
  - `Deselect`: Smooth elastic scale reset.

---

## 4. Mission Notification Banner
- **Artboard:** `MissionNotification` (Size: 480x120)
- **State Machine:** `NotificationSM`
- **Inputs & Types:**
  - `showAlert` (Trigger): Fires when an active scam scenario is detected in district.
  - `dismiss` (Trigger): User accepts or dismisses alert.
  - `urgency` (Number): 1 (Routine Drill) to 3 (Emergency Lockdown).
- **States & Transitions:**
  - `OffScreen`: Hidden above viewport `y: -150`.
  - `PopIn`: Drops down with bouncy overshoot, comic drop shadow stamps onto screen.
  - `Pulsing`: Amber/red beacon waves radiate from badge.
  - `Exit`: Slides up and collapses.

---

## 5. Mission Completion & Grade Stamped Badge
- **Artboard:** `MissionCompleteBadge` (Size: 320x320)
- **State Machine:** `CompletionSM`
- **Inputs & Types:**
  - `triggerSuccess` (Trigger): Score delta > 0.
  - `triggerFail` (Trigger): Player fell for scam bait.
  - `perfectStreak` (Boolean): 3+ consecutive correct decisions.
- **States & Transitions:**
  - `Hidden`: Scale 0%.
  - `SlamDown`: Rubber-stamp slam with dust burst particles.
  - `ConfettiBurst`: Comic star particles and "SLAYED!" banner unfurl.
  - `Rest`: Floating idle with specular sheen sweep.

---

## 6. Achievement Trophy Unfurl
- **Artboard:** `AchievementCard` (Size: 360x240)
- **State Machine:** `AchievementSM`
- **Inputs & Types:**
  - `unlockTrigger` (Trigger): Badge criterion satisfied (e.g. "KYC Crusader").
  - `tier` (Number): 1 (Bronze), 2 (Silver), 3 (Gold), 4 (Diamond).
- **States & Transitions:**
  - `Collapsed`: Zero width.
  - `RibbonUnfurl`: Gold ribbon spins out, trophy rises from center plinth.
  - `Shimmer`: Radiant gradient beam rotates 360 degrees behind trophy.

---

## 7. Scam Alert Hazard Flasher
- **Artboard:** `ScamAlertFlasher` (Size: 200x200, matching `scene.rml`)
- **State Machine:** `ScamAlertStateMachine`
- **Inputs & Types:**
  - `threatActive` (Boolean): Sets active warning cycle.
  - `neutralize` (Trigger): Player identifies red flag correctly.
- **States & Transitions:**
  - `Idle`: Static warning triangle.
  - `WarningFlash`: Red/yellow alternating hazard beacon with soundwave ripple.
  - `Neutralized`: Green shield slides over hazard triangle and dissolves to checkmark.

---

## 8. Loading & Discovery Fog-of-War Indicator
- **Artboard:** `DiscoveryIndicator` (Size: 250x250)
- **State Machine:** `DiscoverySM`
- **Inputs & Types:**
  - `isScanning` (Boolean): Radar sweep active during chunk generation.
  - `isDiscovered` (Trigger): Unlocks chunk permanently.
- **States & Transitions:**
  - `FogPulse`: Translucent cream clouds hovering over uncharted sector.
  - `RadarPing`: Expanding sonar rings reveal road outlines.
  - `Disperse`: Clouds part outwards with spring physics, snapping landmarks into crisp focus.

---

## 9. District Level Unlock Gateway
- **Artboard:** `DistrictUnlockGateway` (Size: 500x300)
- **State Machine:** `DistrictUnlockSM`
- **Inputs & Types:**
  - `unlockDistrict` (Trigger): Required mastery % reached in previous sector.
  - `districtIndex` (Number): 0 = Financial, 1 = Market, 2 = Career, 3 = Civic, 4 = Boss Core.
- **States & Transitions:**
  - `Padlocked`: Heavy cyber chains with lock icon over district gate.
  - `KeyTurn`: Golden key enters keyhole, sparks burst.
  - `GateAscent`: Gateway arches lift into sky, confetti fireworks launch, road unrolls.

---

## 10. Interactive Pocket City Game HUD
- **Artboard:** `InteractiveHUD` (Size: 600x90)
- **State Machine:** `HudStateMachine`
- **Inputs & Types:**
  - `activeTab` (Number): 0: Mayor, 1: Stats, 2: Quests, 3: Events.
  - `hoverIndex` (Number): 0 to 4.
  - `clickTrigger` (Trigger): Tab pressed.
- **States & Transitions:**
  - `Rest`: White comic pill with offset dark navy shadow.
  - `TabSelect`: Target tab expands in width with bright yellow `#FFDB45` fill and icon bounce.
  - `BadgeIncrement`: XP counter ticks up with bouncy numbers.
