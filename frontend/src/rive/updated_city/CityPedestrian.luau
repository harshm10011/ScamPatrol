-- Pedestrian character with walking animation

local function createPedestrianShape(path)
  -- Simple pedestrian representation
  -- Head
  path:moveTo(Vector.xy(0, -15))
  path:lineTo(Vector.xy(5, -10))
  path:lineTo(Vector.xy(-5, -10))
  path:close()
  
  -- Body
  path:moveTo(Vector.xy(0, -10))
  path:lineTo(Vector.xy(0, 0))
  
  -- Legs
  path:moveTo(Vector.xy(0, 0))
  path:lineTo(Vector.xy(-5, 15))
  path:moveTo(Vector.xy(0, 0))
  path:lineTo(Vector.xy(5, 15))
  
  -- Arms
  path:moveTo(Vector.xy(0, -5))
  path:lineTo(Vector.xy(-8, -5))
  path:moveTo(Vector.xy(0, -5))
  path:lineTo(Vector.xy(8, -5))
end

-- Define the pedestrian node
local function initPedestrian()
  return {
    walkSpeed = 1.0,
    isWalking = false,
    direction = 1,
    path = Path.new(),
    walkingOffset = 0,
    animationTime = 0,
  }
end

-- Called every frame
local function advancePedestrian(self, seconds)
  if self.isWalking then
    self.animationTime = self.animationTime + seconds
    self.walkingOffset = math.sin(self.animationTime * self.walkSpeed * 2) * 3
  else
    self.walkingOffset = 0
    self.animationTime = 0
  end
  
  return true
end

-- Update when inputs change
local function updatePedestrian(self)
  self.path:reset()
  createPedestrianShape(self.path)
  return true
end

-- Draw the pedestrian
local function drawPedestrian(self, renderer)
  -- Save renderer state
  renderer:save()
  
  -- Apply walking animation
  local transform = Mat2D.identity()
  transform.tx = self.walkingOffset * self.direction
  
  -- Draw pedestrian
  local paint = Paint.with({ color = 0xFF2196F3 })  -- Blue
  local stroke = Paint.with({ color = 0xFF0D47A1, style = "stroke", thickness = 1 })  -- Dark blue stroke
  
  renderer:transform(transform)
  renderer:drawPath(self.path, paint)
  renderer:drawPath(self.path, stroke)
  
  -- Restore renderer state
  renderer:restore()
end

return function()
  return {
    walkSpeed = 1.0,
    isWalking = false,
    direction = 1,
    path = Path.new(),
    walkingOffset = 0,
    animationTime = 0,
    init = initPedestrian,
    advance = advancePedestrian,
    update = updatePedestrian,
    draw = drawPedestrian,
  }
end