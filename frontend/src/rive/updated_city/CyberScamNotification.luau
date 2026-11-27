-- Scam alert notification with animation

local function createAlertShape(path)
  -- Create alert triangle
  path:moveTo(Vector.xy(0, -15))
  path:lineTo(Vector.xy(15, 15))
  path:lineTo(Vector.xy(-15, 15))
  path:close()
  
  -- Add exclamation mark
  path:moveTo(Vector.xy(0, -5))
  path:lineTo(Vector.xy(0, 5))
end

-- Define the notification node
local function initNotification()
  return {
    isVisible = false,
    alertLevel = 0,
    path = Path.new(),
    pulseAmount = 0,
    animationTime = 0,
  }
end

-- Called every frame
local function advanceNotification(self, seconds)
  if self.isVisible then
    self.animationTime = self.animationTime + seconds
    self.pulseAmount = (math.sin(self.animationTime * 5) + 1) * 0.2 + 0.8
  else
    self.pulseAmount = 1.0
    self.animationTime = 0
  end
  
  return true
end

-- Update when inputs change
local function updateNotification(self)
  self.path:reset()
  createAlertShape(self.path)
  return true
end

-- Draw the notification
local function drawNotification(self, renderer)
  if not self.isVisible then
    return -- Don't draw when not visible
  end
  
  -- Save renderer state
  renderer:save()
  
  -- Apply transformations
  local transform = Mat2D.withScale(self.pulseAmount, self.pulseAmount)
  
  -- Set color based on alert level
  local alertColor = 0xFF4CAF50  -- Default green for normal
  if self.alertLevel == 2 then
    alertColor = 0xFFF44336  -- Red for high alert
  elseif self.alertLevel == 1 then
    alertColor = 0xFFFFC107  -- Yellow for warning
  end
  
  -- Draw alert shape
  local paint = Paint.with({ 
    color = alertColor,
    style = "fill"
  })
  
  local stroke = Paint.with({ 
    color = 0xFF000000,  -- Black stroke
    style = "stroke", 
    thickness = 1
  })
  
  renderer:transform(transform)
  renderer:drawPath(self.path, paint)
  renderer:drawPath(self.path, stroke)
  
  -- Restore renderer state
  renderer:restore()
end

return function()
  return {
    isVisible = false,
    alertLevel = 0,
    path = Path.new(),
    pulseAmount = 0,
    animationTime = 0,
    init = initNotification,
    advance = advanceNotification,
    update = updateNotification,
    draw = drawNotification,
  }
end