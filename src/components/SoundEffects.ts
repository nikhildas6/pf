// Sound effects are disabled across the site
class SoundManager {
  public enabled: boolean = false;

  playChime(type: "pop" | "sparkle" | "step" | "success" = "sparkle") {
    // No sound is played
    void type;
  }
}

export const soundManager = new SoundManager();
