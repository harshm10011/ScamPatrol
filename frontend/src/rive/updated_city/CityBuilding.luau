-- City Building Component with Interactive States

-- Helper function to draw isometric buildings
local function drawIsometricBuilding(path, width, height, depth)
  -- Isometric projection with 2:1 ratio
  local halfWidth = width / 2
  local halfDepth = depth / 2
  local yOffset = height / 2
  
  -- Define vertices in isometric space
  local vertices = {
    Vector.xy(-halfWidth, 0), -- left front
    Vector.xy(halfWidth, 0),  -- right front
    Vector.xy(halfWidth + halfDepth, yOffset + halfDepth), -- right back
    Vector.xy(-halfWidth + halfDepth, yOffset + halfDepth)  -- left back
  }
  
  path:moveTo(vertices[1])
  for i = 2, #vertices do
    path:lineTo(vertices[i])
  end
  path:close()
end

-- Create building with beacon
local function createBuildingWithBeacon(path, buildingType, incidentState)
  -- Drawing for different building types
  local paintFill = Paint.with({ color = 0xFF4CAF50 })
  local paintStroke = Paint.with({ color = 0xFF2E7D32, style = "stroke", thickness = 2 })
  
  if buildingType == "bank" then
    paintFill.color = 0xFF2196F3 -- Blue for banks
  elseif buildingType == "shop" then
    paintFill.color = 0xFFFF9800 -- Orange for shops
  elseif buildingType == "office" then
    paintFill.color = 0xFF9C27B0 -- Purple for offices
  elseif buildingType == "residential" then
    paintFill.color = 0xFF4CAF50 -- Green for residences
  elseif buildingType == "public" then
    paintFill.color = 0xFFFF5722 -- Red for public buildings
  else
    paintFill.color = 0xFF9E9E9E -- Grey default
  end
  
  -- Create building box with isometric projection
  drawIsometricBuilding(path, 80, 60, 40)
  
  -- Return the paints for later use
  return paintFill, paintStroke
end


-- Define the node type
local function initBuilding()
  return {
    buildingType = "bank",
    incidentState = "none",
    isSelected = false,
    basePath = Path.new(),
    beaconPath = Path.new(),
    pulseAmount = 0,
    selectedEffect = 0,
    paintFill = nil,
    paintStroke = nil,
  }
end

-- Called every frame
local function advanceBuilding(self, seconds)
  -- Animate pulsing effect for selected buildings
  if self.isSelected then
    self.pulseAmount = (math.sin(seconds * 5) + 1) * 0.1 + 0.9
    self.selectedEffect = math.abs(math.sin(seconds * 3))
  else
    self.pulseAmount = 1.0
    self.selectedEffect = 0.0
  end
  
  return true
end

-- Update when inputs change
local function updateBuilding(self)
  -- Rebuild paths when building type or incident state changes
  self.basePath:reset()
  self.beaconPath:reset()
  
  self.paintFill, self.paintStroke = createBuildingWithBeacon(
    self.basePath, self.buildingType, self.incidentState)
  
  -- Add beacon if needed
  if self.incidentState ~= "none" then
    local beaconSize = 10
    self.beaconPath:moveTo(Vector.xy(0, -70))
    self.beaconPath:lineTo(Vector.xy(beaconSize, 0))
    self.beaconPath:lineTo(Vector.xy(-beaconSize, 0))
    self.beaconPath:close()
  end
  
  return true
end

-- Draw the building
local function drawBuilding(self, renderer)
  -- Save the renderer state
  renderer:save()
  
  -- Apply transformations for isometric view
  local transform = Mat2D.withScale(self.pulseAmount, self.pulseAmount)
  
  if self.isSelected then
    -- Add selected glow effect
    renderer:modulateOpacity(0.5 + self.selectedEffect * 0.5)
  end
  
  -- Draw the main building
  renderer:transform(transform)
  renderer:drawPath(self.basePath, self.paintFill)
  renderer:drawPath(self.basePath, self.paintStroke)
  
  if self.incidentState ~= "none" then
    -- Draw beacon
    local beaconPaint = Paint.with({ color = 0xFF4CAF50 })
    if self.incidentState == "warning" then
      beaconPaint.color = 0xFFFFC107
    elseif self.incidentState == "alert" then
      beaconPaint.color = 0xFFF44336
    end
    
    renderer:drawPath(self.beaconPath, beaconPaint)
  end
  
  -- Restore renderer state
  renderer:restore()
end

return function()
  return {
    buildingType = "bank",
    incidentState = "none",
    isSelected = false,
    basePath = Path.new(),
    beaconPath = Path.new(),
    pulseAmount = 0,
    selectedEffect = 0,
    paintFill = nil,
    paintStroke = nil,
    init = initBuilding,
    advance = advanceBuilding,
    update = updateBuilding,
    draw = drawBuilding,
  }
end