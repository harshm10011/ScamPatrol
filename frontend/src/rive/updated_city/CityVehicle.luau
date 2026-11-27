-- Vehicle component with driving animation

local function createCarShape(path)
  -- Simple car representation
  -- Car body
  path:moveTo(Vector.xy(-15, -5))
  path:lineTo(Vector.xy(15, -5))
  path:lineTo(Vector.xy(15, 5))
  path:lineTo(Vector.xy(-15, 5))
  path:close()
  
  -- Windows
  path:moveTo(Vector.xy(-10, -3))
  path:lineTo(Vector.xy(10, -3))
  path:lineTo(Vector.xy(10, 3))
  path:lineTo(Vector.xy(-10, 3))
  path:close()
  
  -- Wheels
  path:moveTo(Vector.xy(-10, 7))
  path:lineTo(Vector.xy(10, 7))
  path:lineTo(Vector.xy(10, 10))
  path:lineTo(Vector.xy(-10, 10))
  path:close()
end

-- Define the vehicle node
local function initVehicle()
  return {
    driveSpeed = 1.0,
    isDriving = false,
    direction = 1,
    path = Path.new(),
    drivingOffset = 0,
    animationTime = 0,
  }
end

-- Called every frame
local function advanceVehicle(self, seconds)
  if self.isDriving then
    self.animationTime = self.animationTime + seconds
    self.drivingOffset = math.sin(self.animationTime * self.driveSpeed * 3) * 2
  else
    self.drivingOffset = 0
    self.animationTime = 0
  end
  
  return true
end

-- Update when inputs change
local function updateVehicle(self)
  self.path:reset()
  createCarShape(self.path)
  return true
end

-- Draw the vehicle
local function drawVehicle(self, renderer)
  -- Save renderer state
  renderer:save()
  
  -- Apply driving animation
  local transform = Mat2D.identity()
  transform.tx = self.drivingOffset * self.direction
  
  -- Draw vehicle
  local paint = Paint.with({ color = 0xFFEF5350 })  -- Red car
  local stroke = Paint.with({ color = 0xFFB71C1C, style = "stroke", thickness = 1 })  -- Dark red stroke
  
  renderer:transform(transform)
  renderer:drawPath(self.path, paint)
  renderer:drawPath(self.path, stroke)
  
  -- Restore renderer state
  renderer:restore()
end

return function()
  return {
    driveSpeed = 1.0,
    isDriving = false,
    direction = 1,
    path = Path.new(),
    drivingOffset = 0,
    animationTime = 0,
    init = initVehicle,
    advance = advanceVehicle,
    update = updateVehicle,
    draw = drawVehicle,
  }
end