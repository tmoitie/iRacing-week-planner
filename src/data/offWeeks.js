export default {
  // Commented out series kept in here for when iRacing schedule next season, often with the same settings
  // SCCA Runoffs week starts 2026-11-17, with races on November 21 and 22.
  // The generated end date rounds down to the opening Tuesday.
  6771: { weekEndOffset: { days: 7 } }, // 506 | Formula Vee
  6772: { weekEndOffset: { days: 7 } }, // 507 | Spec Racer Ford
  6773: { weekEndOffset: { days: 7 } }, // 508 | Global MX-5 Spec Miata
  6774: { weekEndOffset: { days: 7 } }, // 510 | USF2000
  6775: { weekEndOffset: { days: 7 } }, // 511 | GT4
  6776: { weekEndOffset: { days: 7 } }, // 545 | Renault Clio

  // 570 │ 6621   │ Dirt        │ A     │ World of Outlaws Pro Qualifying Series | 2026-09-21
  6621: {
    weekStartOffset: { days: 1 },
  },

  // 560 │ 5722   │ Formula Car │ A     │ INDYCAR Thrustmaster Pro Qualifying Series
  // 5722: {
  //   offWeeks: [
  //     6.1,
  //   ],
  // },

  // 501 │ 6075   │ Dirt        │ C     │ Dirt 410 Sprint Car Tour | 2026-11-10
  6075: {
    offWeeks: [5.1, 17.1, 29.1],
  },
  // 500 │ 6074   │ Dirt        │ C     │ Dirt Super Late Model Tour | 2026-11-10
  6074: {
    offWeeks: [7.1, 19.1, 31.1],
  },
  // 575 │ 6076   │ Oval        │ C     │ NASCAR Modified Tour | 2026-12-01
  6076: {
    offWeeks: [
      1.1, 3.1, 3.1, 5.1, 7.1, 8.1, 10.1, 11.1, 13.1, 15.1, 15.1, 16.1, 19.1, 21.1, 23.1, 24.1, 25.1,
    ],
  },
  // 207 │ 6081   │ Oval        │ C     │ NASCAR iRacing Series - Fixed | 2026-11-10
  6081: {
    offWeeks: [
      7.1, 12.1, 22.1,
    ],
  },
  // 229 │ 6080   │ Oval        │ C     │ NASCAR iRacing Series - Open | 2026-11-10
  6080: {
    offWeeks: [
      7.1, 12.1, 22.1,
    ],
  },
  // 574 │ 6077   │ Oval        │ C     │ Super Late Model Tour | 2026-12-08
  6077: {
    offWeeks: [
      1.1, 3.1, 5.1, 7.1, 9.1, 12.1, 12.1, 13.1, 15.1, 17.1, 17.1, 19.1, 22.1, 24.1, 25.1, 26.1,
    ],
  },
  // 601 │ 6073   │ Oval        │ A     │ eNASCAR Coca Cola iRacing Qualifying Series | 2026-05-05
  // 6073: {
  //   offWeeks: [
  //     4.1,
  //   ],
  // },

  // 495 │ 6235   │ Formula Car │ C     │ Formula A - Grand Prix Tour | 2026-12-08
  6235: {
    offWeeks: [
      2.1, 3.1, 5.1, 6.1, 6.1, 7.1, 9.1, 11.1, 13.1, 13.1, 14.1, 15.1, 16.1, 17.1, 18.1, 21.1,
    ],
  },
  // 496 │ 6234   │ Formula Car │ C     │ Formula A - Grand Prix Tour - Fixed | 2026-12-08
  6234: {
    offWeeks: [
      2.1, 3.1, 5.1, 6.1, 6.1, 7.1, 9.1, 11.1, 13.1, 13.1, 14.1, 15.1, 16.1, 17.1, 18.1, 21.1,
    ],
  },
  // 374 │ 6216   │ Formula Car │ C     │ INDYCAR iRacing Series | 2026-09-08
  6216: {
    offWeeks: [
      2.1, 4.1, 4.1, 5.1, 5.1, 6.1, 9.1, 10.1, 11.1, 12.1, 12.1,
    ],
  },
  // 616 │ 6229   │ Formula Car │ C     │ Indy NXT iRacing Series | 2026-09-08
  6229: {
    offWeeks: [
      2.1, 4.1, 4.1, 5.1, 5.1, 6.1, 6.1, 8.1, 9.1, 10.1, 11.1, 11.1,
    ],
  },
  // 275 │ 6236   │ Sports Car  │ D     │ Nurburgring Endurance Championship | 2026-11-10
  6236: {
    offWeeks: [
      1.1, 2.1, 2.1, 3.1, 3.1, 3.1, 4.1, 5.1, 5.1, 5.1, 6.1, 6.1, 6.1, 6.1, 7.1, 7.1, 8.1, 8.1, 8.1, 8.1, 8.1,
      9.1, 9.1, 9.1,
    ],
  },
  // 492 │ 6465   │ Sports Car  │ C     │ IMSA Michelin Pilot Challenge Series | 2026-09-26
  // 6465: {
  //   offWeeks: [
  //     0.1, 1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 572 │ 6466   │ Sports Car  │ C     │ IMSA Sportscar Endurance Challenge | 2026-09-19
  // 6466: {
  //   offWeeks: [
  //     1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 331 │ 6483   │ Sports Car  │ B     │ Global Endurance Tour | 2026-09-26
  // 6483: {
  //   offWeeks: [
  //     0.1, 1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 419 │ 6486   │ Sports Car  │ B     │ IMSA Endurance Series | 2026-09-19
  // 6486: {
  //   offWeeks: [
  //     1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 492 │ 6650   │ Sports Car  │ C     │ IMSA Michelin Pilot Challenge Series | 2026-12-26
  6650: {
    offWeeks: [
      0.1, 1.1, 2.1, 3.1, 4.1, 5.1,
    ],
  },
  // 572 │ 6651   │ Sports Car  │ C     │ IMSA Sportscar Endurance Challenge | 2026-12-19
  6651: {
    offWeeks: [
      1.1, 2.1, 3.1, 4.1, 5.1,
    ],
  },
  // 331 │ 6668   │ Sports Car  │ B     │ Global Endurance Tour | 2026-12-26
  6668: {
    offWeeks: [
      0.1, 1.1, 2.1, 3.1, 4.1, 5.1,
    ],
  },
  // 419 │ 6671   │ Sports Car  │ B     │ IMSA Endurance Series | 2026-12-19
  6671: {
    offWeeks: [
      1.1, 2.1, 3.1, 4.1, 5.1,
    ],
  },
  // 492 │ 6102   │ Sports Car  │ C     │ IMSA Michelin Pilot Challenge Series | 2026-06-09
  // 6102: {
  //   offWeeks: [
  //     0.1, 1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 572 │ 6103   │ Sports Car  │ C     │ IMSA Sportscar Endurance Challenge | 2026-06-02
  // 6103: {
  //   offWeeks: [
  //     1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 331 │ 6120   │ Sports Car  │ B     │ Global Endurance Tour | 2026-06-09
  // 6120: {
  //   offWeeks: [
  //     0.1, 1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 419 │ 6123   │ Sports Car  │ B     │ IMSA Endurance Series | 2026-06-02
  // 6123: {
  //   offWeeks: [
  //     1.1, 2.1, 3.1, 4.1, 5.1,
  //   ],
  // },
  // 579 │ 6261   │ Formula Car │ C     │ Vintage Grand Prix Tour | 2026-11-25
  6261: {
    offWeeks: [
      1.1, 2.1, 3.1, 4.1, 5.1, 5.1, 6.1, 7.1, 8.1, 9.1, 10.1, 11.1, 11.1, 12.1, 13.1, 14.1, 15.1,
    ],
  },
  // 619 │ 6263   │ Sports Car  │ B     │ iRacing DTM Series | 2026-10-14
  6263: {
    offWeeks: [
      1.1, 1.1, 1.1, 2.1, 2.1, 2.1, 3.1, 4.1, 4.1, 5.1, 5.1, 6.1, 6.1, 6.1, 7.1, 7.1, 7.1,
    ],
  },
  // 451 │ 6434   │ Sports Car  │ C     │ Creventic Endurance Series
  6434: {
    offWeeks: [
      1.1,1.1,1.1,1.1,2.1,2.1,2.1,3.1,3.1,3.1,4.1,
    ],
  },
};
