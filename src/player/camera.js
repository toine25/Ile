// Third-person camera: orbit by drag, gentle auto-follow, never inside terrain or under the sea.

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createFollowCamera(cam) {
  const c = {
    yaw: Math.PI, // 0 looks north (-z)
    pitch: 0.32,
    dist: 7.5,
    curDist: 7.5,
    sinceLook: 99,
    pos: [0, 10, 0],
    look(dx, dy) {
      if (!dx && !dy) return;
      this.yaw -= dx * 0.0065;
      this.pitch = clamp(this.pitch + dy * 0.005, -0.2, 1.2);
      this.sinceLook = 0;
    },
    /** target: player state; input: current move input; env: {height, wave, t}. */
    update(player, input, dt, env) {
      this.sinceLook += dt;
      // Auto-follow only while walking away from the camera, a while after the last manual look.
      if (this.sinceLook > 2.5 && player.speed > 2 && input.mz > 0.3 && Math.abs(input.mx) < 0.6) {
        const want = player.yaw + Math.PI;
        let d = want - this.yaw;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        this.yaw += d * Math.min(1, dt * 0.9);
      }
      const tx = player.pos[0], tz = player.pos[2];
      const ty = player.pos[1] + (player.mode === 'swim' ? 1.5 : 1.55);
      const bx = Math.sin(this.yaw), bz = Math.cos(this.yaw);
      const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
      // Lift the camera above rising ground first; pull in only if a ridge blocks the view.
      const fx = tx + bx * cp * this.dist, fz = tz + bz * cp * this.dist;
      const lift = Math.max(0, env.height(fx, fz) + 0.9 - (ty + sp * this.dist));
      let want = this.dist;
      for (let i = 1; i < 8; i++) {
        const f = i / 8;
        const px = tx + bx * cp * this.dist * f, pz = tz + bz * cp * this.dist * f;
        const py = ty + (sp * this.dist + lift) * f;
        if (env.height(px, pz) + 0.4 > py) { want = Math.max(1.8, this.dist * f - 0.6); break; }
      }
      this.curDist += (want - this.curDist) * Math.min(1, dt * (want < this.curDist ? 12 : 3));
      this.curLift = (this.curLift || 0) + (lift - (this.curLift || 0)) * Math.min(1, dt * 6);
      const d = this.curDist, k = d / this.dist;
      let x = tx + bx * cp * d, z = tz + bz * cp * d, y = ty + sp * d + this.curLift * k;
      y = Math.max(y, env.height(x, z) + 0.6, env.wave(x, z, env.t) + 0.45);
      this.pos[0] = x; this.pos[1] = y; this.pos[2] = z;
      cam.position.set(x, y, z);
      cam.lookAt(tx, ty - 0.15 + Math.max(0, -this.pitch) * 1.5, tz);
    },
  };
  return c;
}
