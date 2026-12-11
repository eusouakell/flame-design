// Optional parity adapter for legacy Fluent React theme tokens.
// Keep the installed Fluent motion behavior by default; reduced motion
// must also be handled by the actual motion components / provider.
export const flameFluentMotionParity = {
  "durationUltraFast": "50ms",
  "durationFaster": "100ms",
  "durationFast": "150ms",
  "durationNormal": "200ms",
  "durationGentle": "250ms",
  "durationSlow": "300ms",
  "durationSlower": "400ms",
  "durationUltraSlow": "500ms",
  "curveEasyEase": "cubic-bezier(0.33, 0, 0.67, 1)",
  "curveDecelerateMax": "cubic-bezier(0.1, 0.9, 0.2, 1)",
  "curveAccelerateMin": "cubic-bezier(0.8, 0, 0.78, 1)",
  "curveEasyEaseMax": "cubic-bezier(0.8, 0, 0.2, 1)",
  "curveLinear": "cubic-bezier(0, 0, 1, 1)"
} as const;
export const flameMotion = {
  "default": {
    "motion.transition.feedback": {
      "duration": {
        "value": 100,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.33,
        0,
        0.67,
        1
      ]
    },
    "motion.transition.press": {
      "duration": {
        "value": 100,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.33,
        0,
        0.67,
        1
      ]
    },
    "motion.transition.hover": {
      "duration": {
        "value": 150,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.33,
        0,
        0.67,
        1
      ]
    },
    "motion.transition.enter": {
      "duration": {
        "value": 200,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.1,
        0.9,
        0.2,
        1
      ]
    },
    "motion.transition.exit": {
      "duration": {
        "value": 150,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.8,
        0,
        0.78,
        1
      ]
    },
    "motion.transition.layout": {
      "duration": {
        "value": 250,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.8,
        0,
        0.2,
        1
      ]
    },
    "motion.transition.expressive.sketch": {
      "duration": {
        "value": 400,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.33,
        0,
        0.67,
        1
      ]
    },
    "motion.transition.expressive.sticker": {
      "duration": {
        "value": 300,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.2,
        0.8,
        0.3,
        1.12
      ]
    },
    "motion.transition.expressive.collage": {
      "duration": {
        "value": 500,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.1,
        0.9,
        0.2,
        1
      ]
    },
    "motion.transition.expressive.faisca": {
      "duration": {
        "value": 400,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.2,
        0.8,
        0.3,
        1.12
      ]
    },
    "motion.transition.expressive.glitch": {
      "duration": {
        "value": 150,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0.33,
        0,
        0.67,
        1
      ]
    },
    "motion.distance.enter": {
      "value": 8,
      "unit": "px"
    },
    "motion.distance.exit": {
      "value": 4,
      "unit": "px"
    },
    "motion.distance.sketch": {
      "value": 2,
      "unit": "px"
    },
    "motion.distance.collage": {
      "value": 16,
      "unit": "px"
    },
    "motion.distance.glitch": {
      "value": 2,
      "unit": "px"
    },
    "motion.scale.press": 0.98,
    "motion.scale.accent": 1.04
  },
  "reduced-motion": {
    "motion.transition.feedback": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.press": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.hover": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.enter": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.exit": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.layout": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.expressive.sketch": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.expressive.sticker": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.expressive.collage": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.expressive.faisca": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.transition.expressive.glitch": {
      "duration": {
        "value": 0,
        "unit": "ms"
      },
      "delay": {
        "value": 0,
        "unit": "ms"
      },
      "timingFunction": [
        0,
        0,
        1,
        1
      ]
    },
    "motion.distance.enter": {
      "value": 0,
      "unit": "px"
    },
    "motion.distance.exit": {
      "value": 0,
      "unit": "px"
    },
    "motion.distance.sketch": {
      "value": 0,
      "unit": "px"
    },
    "motion.distance.collage": {
      "value": 0,
      "unit": "px"
    },
    "motion.distance.glitch": {
      "value": 0,
      "unit": "px"
    },
    "motion.scale.press": 1,
    "motion.scale.accent": 1
  }
} as const;
