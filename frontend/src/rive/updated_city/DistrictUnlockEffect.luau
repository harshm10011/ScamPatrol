-- District unlock animation effect

local function createUnlockShape(path, size)
  -- Create expanding circle for unlock effect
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

-- Define the district unlock effect node
local function initUnlockEffect()
  return {
    isUnlocked = false,
    path = Path.new(),
    expansionAmount = 0,
    animationTime = 0,
  }
end

-- Called every frame
local function advanceUnlockEffect(self, seconds)
  if self.isUnlocked then
    self.animationTime = self.animationTime + seconds
    self.expansionAmount = math.min(self.animationTime * 2, 1.0)  -- Grow from 0 to 1
  else
    self.expansionAmount = 0
    self.animationTime = 0
  end
  
  return true
end

-- Update when inputs change
local function updateUnlockEffect(self)
  self.path:reset()
  createUnlockShape(self.path, 50)
  return true
end

-- Draw the unlock effect
local function drawUnlockEffect(self, renderer)
  if not self.isUnlocked then
    return -- Don't draw when not unlocked
  end
  
  -- Save renderer state
  renderer:save()
  
  -- Apply scale based on expansion
  local scale = 1 + self.expansionAmount * 2  -- Grow 2x
  local transform = Mat2D.withScale(scale, scale)
  
  -- Draw expanding circle
  local paint = Paint.with({ 
    color = 0xFF4CAF50,  -- Green
    style = "stroke", 
    thickness = 3,
    opacity = 1 - self.expansionAmount  -- Fade out as it expands
  })
  
  renderer:transform(transform)
  renderer:drawPath(self.path, paint)
  
  -- Restore renderer state
  renderer:restore()
end

return function()
  return {
    isUnlocked = false,
    path = Path.new(),
    expansionAmount = 0,
    animationTime = 0,
    init = initUnlockEffect,
    advance = advanceUnlockEffect,
    update = updateUnlockEffect,
    draw = drawUnlockEffect,
  }
end