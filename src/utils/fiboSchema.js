// FIBO JSON Schema for Scene Generation
export const fiboSchema = {
  scene: {
    description: "Complete scene description",
    lighting: {
      type: "string",
      enum: ["dramatic", "soft", "natural", "cinematic", "moody", "bright"]
    },
    color_palette: {
      type: "array",
      items: { type: "string" }
    },
    camera: {
      angle: {
        type: "string", 
        enum: ["eye-level", "low-angle", "high-angle", "dutch-angle", "overhead"]
      },
      shot_type: {
        type: "string",
        enum: ["close-up", "medium-shot", "wide-shot", "extreme-wide", "over-the-shoulder"]
      },
      fov: {
        type: "number",
        minimum: 30,
        maximum: 120
      }
    },
    composition: {
      rule_of_thirds: { type: "boolean" },
      leading_lines: { type: "boolean" },
      symmetry: { type: "boolean" }
    },
    mood: {
      type: "string",
      enum: ["mysterious", "joyful", "tense", "peaceful", "epic", "intimate"]
    }
  },
  multi_shot: {
    type: "array",
    items: {
      shot_number: { type: "number" },
      description: { type: "string" },
      camera_settings: { $ref: "#/scene/camera" },
      duration: { type: "number" }
    }
  }
}

// Example FIBO JSON output
export const exampleFIBO = {
  scene: {
    description: "A mysterious detective in a rain-soaked alley at night",
    lighting: "dramatic",
    color_palette: ["#2c3e50", "#34495e", "#7f8c8d", "#bdc3c7"],
    camera: {
      angle: "low-angle",
      shot_type: "wide-shot", 
      fov: 75
    },
    composition: {
      rule_of_thirds: true,
      leading_lines: true,
      symmetry: false
    },
    mood: "mysterious"
  },
  multi_shot: [
    {
      shot_number: 1,
      description: "Wide shot of alley with detective silhouette",
      camera_settings: {
        angle: "wide-shot",
        shot_type: "extreme-wide",
        fov: 90
      },
      duration: 5
    },
    {
      shot_number: 2,
      description: "Close-up on detective's determined face",
      camera_settings: {
        angle: "eye-level", 
        shot_type: "close-up",
        fov: 45
      },
      duration: 3
    }
  ]
}