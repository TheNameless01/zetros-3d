/**
 * Exact 1:1 metric dimensional constants for the 2013 Mercedes-Benz Zetros 2733A 6x6 (BM 949.066).
 * Derived strictly from SRC-01 (W00.10-1145-00, p. 13-18) and SRC-02 (p. 59-62).
 *
 * Coordinate convention:
 *   +Z = Forward (front bumper at +4.12 m, rear tail at -5.45 m)
 *   +Y = Up (ground plane at Y = 0.00 m)
 *   +X = Left (LHD Driver side); -X = Right (Co-driver / curb side)
 */
export const ZETROS_DIMS = {
  // Axle centerlines (Wheelbase 4,750 mm + 1,450 mm)
  Z_AXLE_1: 2.60, // AL7/56 DS-9 Front
  Z_AXLE_2: -2.15, // HD7/56 DS-13 Rear 1 (2.60 - 4.75)
  Z_AXLE_3: -3.60, // HL7/56 DS-13 Rear 2 (-2.15 - 1.45)

  // Overall extents (~9.574 m total length, 2.53 m width)
  Z_FRONT_BUMPER: 4.12,
  Z_REAR_TAIL: -5.45,

  // Tires & Track (14.00 R20 -> OD 1.274 m, radius 0.637 m)
  TIRE_RADIUS: 0.637,
  TIRE_WIDTH: 0.365,
  TRACK_HALF_WIDTH: 1.05, // Outer width = 2 * (1.05 + 0.1825) = 2.465 m

  // Ladder Frame S 500 MC (CoG 0.950 m = 0.268 m below frame top -> 1.218 m)
  FRAME_TOP_Y: 1.218,
  FRAME_HEIGHT: 0.28,
  FRAME_RAIL_X: 0.43,
  FRAME_RAIL_THICKNESS: 0.085,

  // Cargo Platform (6,200 x 2,450 x 500 mm, upper floor height ~1.565 m)
  CARGO_Z_FRONT: 0.75,
  CARGO_Z_REAR: -5.45,
  CARGO_WIDTH: 2.45,
  CARGO_FLOOR_TOP_Y: 1.565,
  CARGO_SIDE_HEIGHT: 0.50,

  // Cab & Tilting Hood (unladen cab roof height ~2.845 m)
  CAB_Z_FRONT: 2.35,
  CAB_Z_REAR: 0.92,
  CAB_WIDTH: 2.38,
  CAB_ROOF_Y: 2.845,
  HOOD_PIVOT_Y: 1.36,
  HOOD_PIVOT_Z: 4.02,
} as const;
