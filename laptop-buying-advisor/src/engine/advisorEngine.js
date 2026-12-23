
import { laptopProfiles } from "../data/laptopData";

const useLabels = {
  study: "studying",
  office: "office work",
  programming: "programming",
  gaming: "gaming",
  creative: "creative work",
  business: "business",
  browsing: "browsing"
};

export function analyzeLaptopPreferences(profile) {
  const recommendations = laptopProfiles.map((laptop) => {
    let score = 0;
    const reasons = [];
    const warnings = [];

    // Budget compatibility
    if (profile.budget >= laptop.minBudget) {
      score += 25;
      reasons.push("Fits within your selected budget range.");
    } else {
      score -= 35;
      warnings.push("May exceed your selected budget.");
    }

    if (profile.budget >= laptop.minBudget && profile.budget <= laptop.maxBudget) {
      score += 10;
    }

    // Primary use compatibility
    if (laptop.uses.includes(profile.primaryUse)) {
      score += 25;
      reasons.push(`Suitable for ${useLabels[profile.primaryUse]}.`);
    } else {
      score -= 15;
    }

    // Secondary use
    if (profile.secondaryUse !== "none") {
      if (
        laptop.uses.includes(profile.secondaryUse) ||
        (profile.secondaryUse === "travel" && laptop.id === "ultrabook")
      ) {
        score += 10;
        reasons.push("Also supports your secondary use.");
      } else {
        score -= 8;
      }
    }

    // Gaming requirements
    if (profile.gamingLevel === "high" || profile.gamingLevel === "competitive") {
      if (laptop.id === "gaming" || laptop.id === "creator") {
        score += 20;
        reasons.push("Has a dedicated graphics-oriented configuration.");
      } else {
        score -= 30;
        warnings.push("Integrated graphics may not meet your gaming requirements.");
      }
    } else if (profile.gamingLevel === "medium") {
      if (laptop.id === "gaming" || laptop.id === "creator") score += 10;
      if (laptop.id === "student" || laptop.id === "developer") score += 5;
    } else if (profile.gamingLevel === "none" && laptop.id === "gaming") {
      score -= 10;
    }

    // Portability
    if (profile.portability === "veryHigh" || profile.portability === "high") {
      if (laptop.id === "ultrabook" || laptop.id === "business" || laptop.id === "student") {
        score += 12;
        reasons.push("A good match for carrying your laptop frequently.");
      }
      if (laptop.id === "gaming") score -= 12;
    }

    if (profile.portability === "low" && ["gaming", "creator"].includes(laptop.id)) {
      score += 5;
    }

    // Screen preference
    if (profile.screen === "small" && ["ultrabook", "business"].includes(laptop.id)) {
      score += 8;
    }
    if (profile.screen === "large" && ["gaming", "creator"].includes(laptop.id)) {
      score += 8;
    }

    // RAM requirements
    if (profile.ram >= 32) {
      if (["creator", "gaming", "developer"].includes(laptop.id)) {
        score += 12;
        reasons.push("Suitable for higher-memory configurations.");
      } else {
        score -= 8;
        warnings.push("Check whether the model supports your desired RAM capacity.");
      }
    }

    // Storage requirements
    if (profile.storage >= 1024) {
      if (["gaming", "creator", "developer"].includes(laptop.id)) {
        score += 8;
        reasons.push("Suitable for larger SSD configurations.");
      }
    }

    // Battery requirements
    if (profile.battery === "maximum" || profile.battery === "high") {
      if (["ultrabook", "business", "student"].includes(laptop.id)) {
        score += 12;
        reasons.push("Better suited to battery-focused use.");
      }
      if (laptop.id === "gaming") {
        score -= 12;
        warnings.push("Gaming laptops generally offer shorter battery life under heavy load.");
      }
    }

    // Operating system
    if (profile.os === "macos") {
      if (laptop.id === "ultrabook" || laptop.id === "creator") {
        score += 5;
        reasons.push("This category includes suitable macOS options.");
      } else {
        warnings.push("Verify operating-system compatibility before purchasing.");
      }
    }

    if (profile.os === "linux" && laptop.id === "developer") {
      score += 7;
      reasons.push("A development-focused category worth considering for Linux.");
    }

    if (profile.os === "chromeos" && !["budget", "student"].includes(laptop.id)) {
      score -= 12;
    }

    return {
      ...laptop,
      score: Math.max(0, Math.min(100, score)),
      reasons,
      warnings
    };
  });

  recommendations.sort((a, b) => b.score - a.score);

  const best = recommendations[0];

  const specs = [];

  if (profile.primaryUse === "gaming" || profile.gamingLevel === "high" ||
      profile.gamingLevel === "competitive") {
    specs.push("Prioritize a dedicated GPU and check its actual gaming benchmarks.");
  }

  if (profile.primaryUse === "programming") {
    specs.push("Prefer a modern multi-core processor, 16–32 GB RAM, and a comfortable keyboard.");
  }

  if (profile.primaryUse === "creative") {
    specs.push("Look for a color-accurate display, sufficient RAM, and GPU acceleration.");
  }

  if (profile.ram >= 32) {
    specs.push(`Target at least ${profile.ram} GB RAM and verify whether it is upgradeable.`);
  } else if (profile.ram === 0) {
    specs.push("16 GB RAM is a sensible starting point for most users.");
  } else {
    specs.push(`Look for at least ${profile.ram} GB RAM.`);
  }

  if (profile.storage >= 1024) {
    specs.push("Choose at least a 1 TB SSD.");
  } else if (profile.storage > 0) {
    specs.push(`Target at least ${profile.storage} GB SSD storage.`);
  }

  if (profile.battery === "maximum" || profile.battery === "high") {
    specs.push("Check independent battery tests, not just manufacturer claims.");
  }

  specs.push("Check screen quality, keyboard comfort, ports, warranty, and upgradeability.");
  specs.push("Compare the exact processor and GPU model, not just the product family name.");

  const rules = [
    {
      title: "Budget rule",
      description: `The selected budget is ${profile.budget >= 3000 ? "$2,000+" : `$${profile.budget}`} and is used to filter suitable laptop categories.`
    },
    {
      title: "Primary workload rule",
      description: `The main intended use is ${useLabels[profile.primaryUse]}.`
    },
    {
      title: "Performance rule",
      description: `The selected RAM requirement is ${profile.ram === 0 ? "not specified" : `${profile.ram} GB`}, and the storage requirement is ${profile.storage === 0 ? "not specified" : `${profile.storage} GB`}.`
    },
    {
      title: "Portability and battery rule",
      description: `Portability preference: ${profile.portability}; battery preference: ${profile.battery}.`
    },
    {
      title: "Operating system rule",
      description: `The selected operating system preference is ${profile.os === "any" ? "no preference" : profile.os}.`
    }
  ];

  if (profile.gamingLevel === "high" || profile.gamingLevel === "competitive") {
    rules.push({
      title: "Dedicated graphics rule",
      description: "Demanding gaming requires a laptop with an appropriately powerful dedicated GPU."
    });
  }

  return {
    best,
    alternatives: recommendations.slice(1, 4),
    recommendations,
    specs,
    rules
  };
}
