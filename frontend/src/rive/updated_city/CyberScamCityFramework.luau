-- CYBER SCAM CITY - RIVE COMPONENTS FRAMEWORK

-- Framework Overview:
-- This framework provides reusable Rive components for creating the CyberScam City educational game.
-- All components work together to create a living, interactive isometric city environment.

-- KEY COMPONENTS:

-- 1. CITY BUILDINGS COMPONENTS
--    - SimpleBuilding: Base building prefab with different types (bank, shop, office, residential, public)
--    - BuildingSelector: Visual selection highlighting
--    - Visual States: Normal, Selected, Warning (yellow beacon), Alert (red beacon)

-- 2. CITY CHARACTERISTICS  
--    - CityPedestrian: Animated walking NPCs
--    - CityVehicle: Animated driving vehicles

-- 3. INTERACTIVE VISUAL FEEDBACK
--    - CyberScamNotification: Alert bubbles for scam notifications
--    - DistrictUnlockEffect: Visual unlock animations for new districts

-- 4. ENVIRONMENT CONTROLS
--    - CityEnvironmentManager: Central controller for time, weather, and state management

-- TECHNICAL SPECIFICATIONS:

-- REUSABILITY:
-- - All components are designed to work in multiple map chunks seamlessly
-- - Modular architecture enables infinite world expansion
-- - Procedural generation ready

-- ANIMATION SYSTEM:
-- - Built-in animations for selection, highlighting, pulsing, and transitions
-- - Smooth visual feedback when interacting with buildings
-- - Responsive to real-time data from ViewModels

-- COMPONENT INTERACTIONS:
-- - Buildups can show warning states through beacon indicators
-- - Selection effects with subtle pulse animations
-- - Scam notifications appear as floating alerts
-- - District unlocks with expanding effects

-- FOR DEVELOPERS:
-- 1. Place building prefabs in your map chunks
-- 2. Control building types with ViewModel properties
-- 3. Animate selection states with isSelected parameter
-- 4. Trigger scam alerts through the notification system
-- 5. Manage district unlocking with unlock effects

-- DESIGN PRINCIPLES:
-- - Premium quality visual feedback
-- - Consistent styling for educational clarity
-- - Performance optimized for web deployment  
-- - Clean, professional interface that doesn't distract from game learning
-- - Scalable architecture for future expansion

-- SUPPORTED BUILDING TYPES:
-- - BANK: Blue buildings with banking-themed visuals
-- - SHOP: Orange buildings representing retail establishments  
-- - OFFICE: Purple buildings for corporate environments
-- - RESIDENTIAL: Green buildings for homes and apartments
-- - PUBLIC: Red buildings for governmental and community centers

-- INCIDENT STATES:
-- - NONE: No scams detected
-- - WARNING: Potential scam detected (yellow beacon)
-- - ALERT: Active scam detected (red beacon)

-- THE FRAMEWORK ENABLES:
-- - Infinite open-world city exploration
-- - Real-time scam detection feedback
-- - Educational gameplay through realistic urban environment
-- - Modular design for easy map chunk creation
-- - Seamless loading of new districts

return function()
  return {
    description = "CyberScam City Framework for Reusable Rive Components"
  }
end