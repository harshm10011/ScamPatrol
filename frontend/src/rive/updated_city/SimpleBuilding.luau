-- Simple Building Component

local function createBuildingShape(path, width, height)
  -- Create a simple rectangle shape
  path:moveTo(Vector.xy(-width/2, -height/2))
  path:lineTo(Vector.xy(width/2, -height/2))
  path:lineTo(Vector.xy(width/2, height/2))
  path:lineTo(Vector.xy(-width/2, height/2))
  path:close()
end

local function initBuilding()
  return {
    buildingType = "bank",
    isSelected = false,
    path = Path.new(),
    pulseAmount = 1.0,
  }
end

local function advanceBuilding(self, seconds)
  -- Simple pulse animation
  if self.isSelected then
    self.pulseAmount = 1.0 + math.sin(seconds * 5) * 0.1
  else
    self.pulseAmount = 1.0
  end
  return true
end

local function updateBuilding(self)
  self.path:reset()
  createBuildingShape(self.path, 80, 60)
  return true
end

local function drawBuilding(self, renderer)
  renderer:save()
  
  -- Apply scaling for pulse effect
  local transform = Mat2D.withScale(self.pulseAmount, self.pulseAmount)
  renderer:transform(transform)
  
  -- Draw with appropriate color
  local paint
  if self.buildingType == "bank" then
    paint = Paint.with({ color = 0xFF2196F3 })
  elseif self.buildingType == "shop" then
    paint = Paint.with({ color = 0xFFFF9800 })
  else
    paint = Paint.with({ color = 0xFF9E9E9E })
  end
  
  local stroke = Paint.with({ color = 0xFF616161, style = "stroke", thickness = 1 })
  
  renderer:drawPath(self.path, paint)
  renderer:drawPath(self.path, stroke)
  
  renderer:restore()
end

return function()
  return {
    buildingType = "bank",
    isSelected = false,
    path = Path.new(),
    pulseAmount = 1.0,
    init = initBuilding,
    advance = advanceBuilding,
    update = updateBuilding,
    draw = drawBuilding,
  }
end