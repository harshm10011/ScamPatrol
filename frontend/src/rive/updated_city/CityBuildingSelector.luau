-- Building selector with highlighting effects

local function createSelectorShape(path, size)
  -- Create circular selection indicator
  local radius = size
  
  local c = 0.5519150244935105707435627
  local unit = {
    Vector.xy(1, 0),
    Vector.xy(1, c),
    Vector.xy(c, 1), -- quadrant 1 ( 4:30)
    Vector.xy(0, 1),
    Vector.xy(-c, 1),
    Vector.xy(-1, c), -- quadrant 2 ( 7:30)
    Vector.xy(-1, 0),
    Vector.xy(-1, -c),
    Vector.xy(-c, -1), -- quadrant 3 (10:30)
    Vector.xy(0, -1),
    Vector.xy(c, -1),
    Vector.xy(1, -c), -- quadrant 4 ( 1:30)
    Vector.xy(1, 0),
  }
  
  local dx = 0
  local dy = 0
  local sx = radius
  local sy = radius
  
  local map = function(p)
    return Vector.xy(p.x * sx + dx, p.y * sy + dy)
  end
  
  path:moveTo(map(unit[1]))
  for i = 1, 12, 3 do
    path:cubicTo(map(unit[i + 1]), map(unit[i + 2]), map(unit[i + 3]))
  end
  path:close()
end

-- Define the selector node
local function initSelector()
  return {
    isSelected = false,
    highlightIntensity = 0,
    path = Path.new(),
    pulseAmount = 0,
  }
end

-- Called every frame
local function advanceSelector(self, seconds)
  -- Pulse animation when selected
  if self.isSelected then
    self.pulseAmount = (math.sin(seconds * 5) + 1) * 0.3 + 0.7
  else
    self.pulseAmount = 1.0
  end
  
  return true
end

-- Update when inputs change
local function updateSelector(self)
  self.path:reset()
  createSelectorShape(self.path, 60)
  return true
end

-- Draw the selection indicator
local function drawSelector(self, renderer)
  if not self.isSelected then
    return -- Don't draw when not selected
  end
  
  -- Save renderer state
  renderer:save()
  
  -- Apply transformations
  local transform = Mat2D.withScale(self.pulseAmount, self.pulseAmount)
  
  -- Draw selection indicator
  local paint = Paint.with({ 
    color = 0xFF4CAF50,  -- Green selection
    style = "stroke", 
    thickness = 2,
    opacity = self.highlightIntensity
  })
  
  renderer:transform(transform)
  renderer:drawPath(self.path, paint)
  
  -- Restore renderer state
  renderer:restore()
end

return function()
  return {
    isSelected = false,
    highlightIntensity = 0,
    path = Path.new(),
    pulseAmount = 0,
    init = initSelector,
    advance = advanceSelector,
    update = updateSelector,
    draw = drawSelector,
  }
end