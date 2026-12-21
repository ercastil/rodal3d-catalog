/** Mock catalog: data as if already laid out under data/stands/<id>/ */

export const siteMeta = {
  place: "Frutillar, Los Lagos",
  crs: "EPSG:32718",
  clusterRoot: "data/",
  mockup: true,
  contactEmail: "ernesto.cast.nav@gmail.com",
};

/** TLS + polygon archive. Drive links require an already-shared Google account. */
export const tlsArchiveProducts = [
  { code: "RAW", path: "TLS/raw", hint: "original scan" },
  { code: "CLIP", path: "TLS/clip", hint: "clipped to plot" },
  { code: "L1", path: "TLS/l1", hint: "xyz + intensity" },
  { code: "L1n", path: "TLS/l1n", hint: "L1, height above ground" },
  { code: "L2A", path: "TLS/l2a", hint: "voxel thinning 20%" },
  { code: "L2An", path: "TLS/l2an", hint: "L2A normalized" },
  { code: "L2B", path: "TLS/l2b", hint: "density thinning 20%" },
  { code: "L2Bn", path: "TLS/l2bn", hint: "L2B normalized" },
  { code: "L2C", path: "TLS/l2c", hint: "curvature thinning 20%" },
  { code: "L2Cn", path: "TLS/l2cn", hint: "L2C normalized" },
  { code: "polygons", path: "polygons", hint: "field trees + clip hull" },
];

/** Catalog stand id → folder name under data/stands/. */
export const tlsArchiveDirByStandId = {
  ruil: "ruil",
  alerce: "alerce",
  lawson_01: "lawson",
  oregon_01: "oregon",
  roble: "roble",
  tepa: "tepa",
  lawson_02: "lawson_02",
  nativo_01: "nativo_01",
  experimento: "experimento",
  rauli_02: "rauli_02",
  rauli_01: "rauli_01",
  nativo_02: "nativo_02",
};

function driveFile(id) {
  return { kind: "file", id };
}
function driveFolder(id) {
  return { kind: "folder", id };
}

/** Google Drive IDs (restricted folder). File links for LAZ; folder for polygons. */
export const tlsArchiveDrive = {
  ruil: {
    RAW: driveFile("1yQckdZLi0xocpFxd-PMbzJTEe7oOCMjw"),
    CLIP: driveFile("10Fv1pzbsNXMvS2nQbnqS2R6UMAMVcJ0G"),
    L1: driveFile("1WiNPXMArcD1hGu30vVmeu5vf3um8wm-D"),
    L1n: driveFile("1gsZoAyXQCFIKmVFGoVl5ZRiyuXhA8GTf"),
    L2A: driveFile("1kMzhO1PCiCsL8L-T2b3QOfnT__WazNXT"),
    L2An: driveFile("1xpKNtR93zDJXvAofiuzndm_nQaX0GGFV"),
    L2B: driveFile("1AA4mnsedPVWpyOHFyiT2Arb_WXlP2DSH"),
    L2Bn: driveFile("1e1FD340g5SG3GaDWo_h7VBIZyDHmdCKv"),
    L2C: driveFile("1dmftJnRvBmp5M7X3f2QzqyF2PYij9tUC"),
    L2Cn: driveFile("16sc5coQBf-NuLznNm2qt2QoRdSr9bquf"),
    polygons: driveFolder("1ctDl44YxmbkO83A7KhbIbnbFm5sFtOPX"),
  },
  alerce: {
    RAW: driveFolder("1danRWFkXj_3azgAA0DLOVZc79SK-3Pl5"),
    CLIP: driveFile("1XSXqFbm5JC3I4BRxNVkuJWbR1aVRuqEU"),
    L1: driveFile("1xl1Jr8zrWBPSv0UEqakpEwwmrpW20hUa"),
    L1n: driveFile("1XV0kYvajQWzWnL3KbuDr3HuW3374wMkV"),
    L2A: driveFile("1W3pZsgq2ANXEWzTB0sF2eOCA91z8e0KS"),
    L2An: driveFile("1JbqDfMZzEUpOH9FO9Thg5PPXkaMV-JFy"),
    L2B: driveFile("1-zP90Xd30jlLvPZ4TDWlRHc5h4ZMb5Oj"),
    L2Bn: driveFile("11hnxUH9ldNC174FzfKuEeEx6FVYDbWuS"),
    L2C: driveFile("1XMboWvbulTYk_u5m7-nMxd_a_pykC6Jh"),
    L2Cn: driveFile("1fV6fXkxf3uusTHUn3iqtrI5L7I9TDlEF"),
    polygons: driveFolder("1gpMNgsxqb7aqmp-_77lMbFIIwPJPnA2k"),
  },
  lawson_01: {
    RAW: driveFile("12VlL4vuNWDpeZB_Cwo9kyv36HubRSF7u"),
    CLIP: driveFolder("1jOsa6iMWUJArsKY0nRNJI426t7ENDCdM"),
    L1: driveFile("1TbdMRLMdqnp01VwxtofH3RBFyzy_ez6i"),
    L1n: driveFile("1fNVH-B75xV1eZNJY1vg2vIIEQ48VEEfx"),
    L2A: driveFile("1dqQYQ9Y3WksyHSWZs7v3vbSQk75Htn4F"),
    L2An: driveFile("1YoBcpLOmItpNVWnNIuua1t9qfzNV7apd"),
    L2B: driveFile("1_QVuqNf-yvFboJI9e4Hjo9R9FRCz5q66"),
    L2Bn: driveFile("1VKei8EglaRxtW96S6VQnidVeu6SntCWt"),
    L2C: driveFile("1MyrgdsqJGWDMfX7Y1clJoKpPadqPQ4kX"),
    L2Cn: driveFile("1cu8quGMXZpYMyGaA4w-aSHsg68CTppEH"),
    polygons: driveFolder("1NKrNiYYK9HBYtNK0W5csZ3fSDGnup3-s"),
  },
  oregon_01: {
    RAW: driveFile("1rIusgwR6rL2QVRrmT9YuqmF6Tw3AR_qJ"),
    CLIP: driveFile("1ztB9Y1K0sGn4T7ucl8zmaf21lGXMNUZ_"),
    L1: driveFile("1Zbc5bIfZfz7rkyyfNdUIrGA-07BVEKT9"),
    L1n: driveFile("1EgcCe9Je80pf17BB1bZSXPzg8noBTKFv"),
    L2A: driveFile("1HS9DjNrRZvE_zYy35zOFgnCbqnq1XkiC"),
    L2An: driveFile("1B1Tn7Pvsdl2kA4Pz-XaNfR5YVshJhD49"),
    L2B: driveFile("1F5kLS6pP8kMAWQ-QW36JtAGoy-M-6TXp"),
    L2Bn: driveFile("1czChReUuUCyiC4vT_gTlCaTVmPEKjv27"),
    L2C: driveFile("1PyN54Z2UQybExgSkLzO_oDRWZj4eTTIl"),
    L2Cn: driveFile("10bPkDDKGQ0wVYaXjckylUAUjrDcLGDSs"),
    polygons: driveFolder("1BuQ3rIcuAK41nJEdTIFHToOsXcTReOUV"),
  },
  roble: {
    RAW: driveFolder("1pgvz7pEDuPb4P-a3PPYTPJGnC_mjDj5f"),
    CLIP: driveFile("1pHGkOsjUvdqP6pR_DQJ_biY_yNQFGr2z"),
    L1: driveFile("1Pl1oj9SAGWkdljNaioCe45T82_fcqzCq"),
    L1n: driveFile("1KD2_uAjCQ_gpEwAu5BfQ8d8I0jZQiFna"),
    L2A: driveFile("1rlV-2LW9VF7e8MyDmpSAHf4-AC9jIYGo"),
    L2An: driveFile("1pl9DuLx4cmtKOxmhMtYKODcACeRj7PyE"),
    L2B: driveFile("1OqpWxP_CvKbV_Py8HtLrYYZYwW0giiKw"),
    L2Bn: driveFile("1xDxBSx-QJ7MZZcvNfDQ4jZ68HoxsnfPY"),
    L2C: driveFile("1-w1i3OevFFpkOH2Ns4f5rD_9sS4SeVGF"),
    L2Cn: driveFile("1KtSZaNf5fsWSeKo6-03-Et9pzGY4s-P6"),
    polygons: driveFolder("1tQcbr_LCUyc_Ij2Mos89sHNuuNkYMAzA"),
  },
  tepa: {
    RAW: driveFolder("1lxriHEIZ254sFHo-3nidaB9BHjcFbLWx"),
    CLIP: driveFile("1-7_nkxssjQOA5_IhkWjz54rc4DciFeQT"),
    L1: driveFile("19r6OkjOVdlWJYtm9_jCnaQpfiCJWH-rw"),
    L1n: driveFile("1pkKEYk8SVBYs0WhtNo5XJBs1Vs9NgNbR"),
    L2A: driveFile("1fBE8bDWP-fdu4Vz2HI1UHPSE9nPR0aGF"),
    L2An: driveFile("1br_Ih3_xbzI5VLrZkVxeyQgpw3clX7Av"),
    L2B: driveFile("1qHZBAGaGNTZazYNEsmMOo87YJtMTi-cg"),
    L2Bn: driveFile("15JmJlLpS2-kJ9weNbtkCrqHPrzyL56ak"),
    L2C: driveFile("1-4yO6ahUyM6_pNsgpERua-VpjILqxCGB"),
    L2Cn: driveFile("13q-L1IOiPsBmvKSAMQCWMBSRq5HB6W9I"),
    polygons: driveFolder("1p66mj8pOZdYgxd5d2Q89tE5Jvq_246F4"),
  },
  lawson_02: {
    RAW: driveFile("1cTdEH_xqTGm3M2EV72R5-SGr9Po2os8x"),
    CLIP: driveFile("170Dh6ZrwLK9sQk1vQu_UsKhUBWpdaouU"),
    L1: driveFile("17C4OiRMzNI7U2s2WHVy8jbO_7Dmp8hrf"),
    L1n: driveFile("1XByRc7nv5P-NfMtnmCkRd7-_b9NPwEbM"),
    L2A: driveFile("1cVQVI1-FQgJEUe-6OBOr0SN5X_8F1iFc"),
    L2An: driveFile("1MLLuAkylTyAlwpWjvxmcB6Tvak7Q0HrZ"),
    L2B: driveFile("1_KTyVmFbtTAioG8yovsXxDPLIZ-lsgvT"),
    L2Bn: driveFile("1aJ5Wjv4BMGvimpgt6P0yc09FadP_Uzwi"),
    L2C: driveFile("1BjXFVVhWPsIfRwJcq70Ibysth8BEjj5e"),
    L2Cn: driveFile("1F4yVssEtdeba7LRStbBIEzSnm-JGkeEv"),
    polygons: driveFolder("1wKfjQxBX9AAHWZsb48CGO6LeHna1caM_"),
  },
  nativo_01: {
    RAW: driveFile("1dpCk-Z6v9-HrN38ZqC-03hq4zUUdUGC_"),
    CLIP: driveFile("1AKJFrMlT9l8imHDuRBjW-gQ5IkPr1KMI"),
    L1: driveFile("13rSUEQGInlx_1m4LalnKBzoMSXEAk2xs"),
    L1n: driveFile("1-ac5Z3saDOpWRX1jn_3wqEF4EgAtIT_7"),
    L2A: driveFile("1kZcsg-nyGm6w8YMLvHiXzSsijQPspjBS"),
    L2An: driveFile("12aqrXtSqCr9F6ZH2gxcRwBurKvCqJ3ed"),
    L2B: driveFile("1VZyfg8lOzxieqy3OmRJvezSRHpHgkwmJ"),
    L2Bn: driveFile("1s8khat8c8QHmWtrT6GgQHdwprfFWz25U"),
    L2C: driveFile("1IFEkx4pVtTjoSNpK5LJtS_gU0eoJLQ3I"),
    L2Cn: driveFile("1unQKCnNIjjyBV6csCN7OXUdzkOnezt9y"),
    polygons: driveFolder("19EEhWo-I3BECy0WqyqGheggdM6CDiH1p"),
  },
  experimento: {
    RAW: driveFile("1tRDFlTMdy_CqoXzyy07dgf1qevyEQxAW"),
    CLIP: driveFile("15CZNIgnYf779_hhQnCy-cKsDTrpAyiCK"),
    L1: driveFile("1G-O5tHO2D48BI7SSCnlWtZfFJNWMBVUe"),
    L1n: driveFile("1QdAT5PMg_6bc8RCuSjtBlcg-kDYWZRj3"),
    L2A: driveFile("1XvOnD83_9tSph5KnouuUHhT6KC8p-LG2"),
    L2An: driveFile("1iPWL3N0jjDtLEz5yibmSx0JfflrUe9fE"),
    L2B: driveFile("1SeSAiJRrerANQK7WDYGWpnLp0xfweHCE"),
    L2Bn: driveFile("1yhvyBI0Csnj3Qh77CcciOsEqFpidhTI_"),
    L2C: driveFile("1yzbfSUOcEoekbP5kBTndGJbmPIxYT3Y7"),
    L2Cn: driveFile("1TgAuT-pF5CD4WURWGgZHV_CklwlgwT5K"),
    polygons: driveFolder("1Fy9jpM-4p7bwCP7Zv1itVeKeaZzgtM4I"),
  },
  rauli_02: {
    RAW: driveFile("17nEiZUTNmNe-magyXPX-BiVT9wW09tSU"),
    CLIP: driveFile("1RnGR2n4hq7dTUMhxNQiOyFfc-ygVgQQU"),
    L1: driveFile("19vP85ZuGIRV8i-XfojjRX0yyZrYyH3kH"),
    L1n: driveFile("1Xg3L98pux110_pQXnHQ9FdtroxM6icz-"),
    L2A: driveFile("1qC0QkANQPj5LEW0KVhfyse-MLScNg_NI"),
    L2An: driveFile("1NpIHcW4t0pol1KILZg6OIExCWqnXZBYm"),
    L2B: driveFile("1o5n4TqPsewcswze1GjkP1zaphRFlvmY8"),
    L2Bn: driveFile("13sFUMBHvRRC9u8IiDR4UJPRslU5qNCZz"),
    L2C: driveFile("1WV04Qi_2Y1RYH3cIdJ9aj83TBwq_AoVR"),
    L2Cn: driveFile("1mt4vCLnZYcY3zb3SMPHys8PrgM0hQgil"),
    polygons: driveFolder("1--UKJ89czFU2rO2IBZHVOjzHyvOLaAwp"),
  },
  rauli_01: {
    RAW: driveFile("1Ygj652wPgAcF-BGij_JMjiRE6maSOynQ"),
    CLIP: driveFile("12ngmmpyE7y5pzeylSqd75ST8quFtws89"),
    L1: driveFile("1HUzPLWYb45ms5gES0GYi1ppaPqKEUZPI"),
    L1n: driveFile("1YXhDH5dwbt9mmhkzQ_nSKDytMpVybqOZ"),
    L2A: driveFile("1N5jOwY01tic2nbceSe62pB-VBfyl9aST"),
    L2An: driveFile("1gR4AhU4oEO5KPlI5laSrnZa_FwIiu1aq"),
    L2B: driveFile("1mce4VbND3bRVGHdJwwS_E1XTEP6DVnqt"),
    L2Bn: driveFile("1gFV9aM9pVkfZLKiOsiS-xMo1MWmJqzio"),
    L2C: driveFile("11QZRLRN6dlzHEFZt0vQj4vp3TcjeBvS4"),
    L2Cn: driveFile("1ImNveaBDkxbdPyGd3iZsGfP74mt_kwQw"),
    polygons: driveFolder("1A7pZT_G6z6Q8LvV0EgqwH8otoyj7TMgX"),
  },
  nativo_02: {
    RAW: driveFile("1QOUHIpH3Fcac5MWEMnfI8Sr--XuQEfws"),
    CLIP: driveFile("1nMiOg8NmP8G-GWWnbi5txZ4rYKJ5ck9q"),
    L1: driveFile("1MRsjdIzTzzIbWFX7H4v6gcmfNIeDZriE"),
    L1n: driveFile("14fEHgt9N4mkta37gzMdzcvvYNTv6JKKi"),
    L2A: driveFile("1-vRzRgPx3wxoBRSoY0JaVnZbQkR5hINp"),
    L2An: driveFile("13584ECm-XniMcHMHlkWZVhcU8YFcirur"),
    L2B: driveFile("1NuESH60ncch5okcFnzj3DEtQBWRVN4Ht"),
    L2Bn: driveFile("1j_ITJFPw9au5Xe-e2H8l2SK9s50BkwDz"),
    L2C: driveFile("1RJfDGbfLpTyG_cNAI6a9X9rFQoSqRdLE"),
    L2Cn: driveFile("10m9RXZPYukKPW55NZjayBZhx_jAEMqnm"),
    polygons: driveFolder("1hCKXcB1hNGpTTBNE5MDvanH1Ch0IwYdy"),
  },
};

/** MLS products registered to the TLS cloud. */
export const mlsArchiveProducts = [
  { code: "REG", path: "MLS/registered", hint: "co-registered to TLS" },
  { code: "CLIP", path: "MLS/clip", hint: "clipped to plot" },
  { code: "CLIPn", path: "MLS/clipn", hint: "CLIP, height above ground" },
];

/** Same shape as tlsArchiveDrive: { standId: { code: driveFile(id) } }. */
export const mlsArchiveDrive = {
  ruil: {
    REG: driveFile("10l7pj-tFvmV114nxIbcTr6z3mNo05dP0"),
    CLIP: driveFile("1zu_nhrPP5-8qtyZbYoNAIcIDhB_ZDtCg"),
    CLIPn: driveFile("1j4scDLsEz8LcrQxtn8I-Pdb0pjoL26Gc"),
  },
  alerce: {
    REG: driveFile("19lUDH3ySFZRbsF9bHP8SMMlWiT6t4WYf"),
    CLIP: driveFile("12N98yZrHz3HFw3WSpFNyOH5OwYcyUUbS"),
    CLIPn: driveFile("1CSmTMfq36FqjVDz5A5Wy_WsGxKm1bk_v"),
  },
  lawson_01: {
    REG: driveFile("1FA1oz04fQRXZY2OzC51YPZV6V2iayfWR"),
    CLIP: driveFile("1YOXqVuPov-NEO3qKajfQE-tXM6SWb_OB"),
    CLIPn: driveFile("1594oM55hAOzXpNP9O6KXewSIpGti2uCz"),
  },
  oregon_01: {
    REG: driveFile("1NpDvtkSaMDZ4p3AIdcsNu8ufgD3k0APz"),
    CLIP: driveFile("1z-dar0oveYBzttDJ-bb0RQ8n3gBaMfzN"),
    CLIPn: driveFile("1awi9GurDSNapQlnJEl_h96vGFkSvSGwc"),
  },
  roble: {
    REG: driveFile("1GmFup27QMIyIVmZyxhFh9n4xAUEMU9S4"),
    CLIP: driveFile("1vUO_j_KGC9SVkOoUSn_0Jvv21eLZetCW"),
    CLIPn: driveFile("1QNJdXY-_t8r0UFDKCH46bQf40VtyazNj"),
  },
  tepa: {
    REG: driveFile("1s0SUmL83iSeRBOgYMASa9-oh8Df7-Hh0"),
    CLIP: driveFile("1EaxOco07PcDG7UHSBRYFHVXkVuqxrDzb"),
    CLIPn: driveFile("1TDHyNf9JtKKk3ZA0nAO0v8qcGGKnkCZD"),
  },
  lawson_02: {
    REG: driveFile("1JS9rA7PbefV05IaK3G5hbC7lPzuc3b7u"),
    CLIP: driveFile("1ZU7UIRXCShfFHzh2Kr1GIsdkppyVvD09"),
    CLIPn: driveFile("1Hcz4kca_ZJwYGC9aLFl0vQOnpQ6xB2R4"),
  },
  nativo_01: {
    REG: driveFile("1Sw0is90uA3pwAkRLO0BGSnBBfiuUPCqN"),
    CLIP: driveFile("1lSUzhTYbfV-JBcPZozZfB9d3-AwKw61B"),
    CLIPn: driveFile("1QtoYm85K_m36z5pvJIC2qUw5lurCoiVk"),
  },
  experimento: {
    REG: driveFile("17wfXfERDjJyhG9iF30u8DtIMk53D9unQ"),
    CLIP: driveFile("1TOlouPTHlR9i-JvvlxJEbraXlT8YA-XH"),
    CLIPn: driveFile("1Fujz7tZN6mqkVZnSlwlF00fYUVtiwjJu"),
  },
  rauli_01: {
    REG: driveFile("1zM6HGWMPXaXlW7DoJ2J8xo-LusEjkpII"),
    CLIP: driveFile("10d93QyqtTa6xWoPPHSPfAGBAShgliXZl"),
    CLIPn: driveFile("1pxYkY_ffgBl4jIEnwtc6MRIyI7btmsij"),
  },
  rauli_02: {
    REG: driveFile("1CPRHyZJbUUx49w4snDJC31-Jj-uxVqaZ"),
    CLIP: driveFile("19oOo8QgqG5wJT3zFSS0dM3u_xuB8dyYx"),
    CLIPn: driveFile("1u32kij4yviZnbN4TxIijlyRMg63S6oVi"),
  },
};
export const mlsArchiveSizes = {
  ruil: { REG: "761M", CLIP: "375M", CLIPn: "379M" },
  alerce: { REG: "517M", CLIP: "275M", CLIPn: "277M" },
  lawson_01: { REG: "516M", CLIP: "356M", CLIPn: "361M" },
  oregon_01: { REG: "663M", CLIP: "341M", CLIPn: "345M" },
  roble: { REG: "764M", CLIP: "385M", CLIPn: "390M" },
  tepa: { REG: "767M", CLIP: "278M", CLIPn: "283M" },
  lawson_02: { REG: "363M", CLIP: "211M", CLIPn: "214M" },
  nativo_01: { REG: "528M", CLIP: "328M", CLIPn: "331M" },
  experimento: { REG: "1.9G", CLIP: "508M", CLIPn: "512M" },
  rauli_01: { REG: "379M", CLIP: "190M", CLIPn: "193M" },
  rauli_02: { REG: "478M", CLIP: "271M", CLIPn: "275M" },
};

export function mlsArchiveHref(standId, code) {
  const entry = mlsArchiveDrive[standId]?.[code];
  return entry?.id
    ? `https://drive.google.com/file/d/${entry.id}/view`
    : null;
}

export function mlsArchiveSize(standId, code) {
  return mlsArchiveSizes[standId]?.[code] ?? null;
}

export function tlsArchiveHref(standId, code) {
  const entry = tlsArchiveDrive[standId]?.[code];
  if (!entry?.id) return null;
  if (entry.kind === "folder") {
    return `https://drive.google.com/drive/folders/${entry.id}`;
  }
  return `https://drive.google.com/file/d/${entry.id}/view`;
}

/** On-disk size of each published TLS product (cluster, binary GiB/MiB). */
export const tlsArchiveSizes = {
  ruil: {
    RAW: "8.7G", CLIP: "6.6G", L1: "894M", L1n: "906M",
    L2A: "214M", L2An: "216M", L2B: "199M", L2Bn: "201M",
    L2C: "196M", L2Cn: "199M", polygons: "212K",
  },
  alerce: {
    RAW: "9.6G", CLIP: "5.5G", L1: "724M", L1n: "733M",
    L2A: "175M", L2An: "176M", L2B: "161M", L2Bn: "163M",
    L2C: "165M", L2Cn: "167M", polygons: "212K",
  },
  lawson_01: {
    RAW: "8.7G", CLIP: "9.2G", L1: "1.2G", L1n: "1.2G",
    L2A: "297M", L2An: "301M", L2B: "274M", L2Bn: "278M",
    L2C: "279M", L2Cn: "283M", polygons: "212K",
  },
  oregon_01: {
    RAW: "7.8G", CLIP: "5.3G", L1: "725M", L1n: "734M",
    L2A: "177M", L2An: "179M", L2B: "166M", L2Bn: "168M",
    L2C: "165M", L2Cn: "167M", polygons: "208K",
  },
  roble: {
    RAW: "16G", CLIP: "12G", L1: "1.5G", L1n: "1.6G",
    L2A: "367M", L2An: "375M", L2B: "360M", L2Bn: "368M",
    L2C: "337M", L2Cn: "345M", polygons: "220K",
  },
  tepa: {
    RAW: "13G", CLIP: "7.4G", L1: "1.0G", L1n: "1.0G",
    L2A: "240M", L2An: "245M", L2B: "236M", L2Bn: "241M",
    L2C: "231M", L2Cn: "236M", polygons: "220K",
  },
  lawson_02: {
    RAW: "4.0G", CLIP: "4.0G", L1: "543M", L1n: "550M", L2A: "130M", L2An: "131M", L2B: "123M", L2Bn: "124M", L2C: "123M", L2Cn: "125M", polygons: "96K",
  },
  nativo_01: {
    RAW: "9.5G", CLIP: "6.7G", L1: "876M", L1n: "888M", L2A: "204M", L2An: "207M", L2B: "198M", L2Bn: "200M", L2C: "199M", L2Cn: "202M", polygons: "96K",
  },
  experimento: {
    RAW: "10.9G", CLIP: "6.2G", L1: "835M", L1n: "849M", L2A: "199M", L2An: "202M", L2B: "190M", L2Bn: "192M", L2C: "181M", L2Cn: "184M", polygons: "96K",
  },
  rauli_02: {
    RAW: "12.8G", CLIP: "13.9G", L1: "1.8G", L1n: "1.9G", L2A: "444M", L2An: "456M", L2B: "420M", L2Bn: "430M", L2C: "426M", L2Cn: "436M", polygons: "96K",
  },
  rauli_01: {
    RAW: "7.2G", CLIP: "6.0G", L1: "886M", L1n: "903M", L2A: "215M", L2An: "219M", L2B: "200M", L2Bn: "204M", L2C: "201M", L2Cn: "204M", polygons: "96K",
  },
  nativo_02: {
    RAW: "13G", CLIP: "14G", L1: "1.8G", L1n: "1.9G", L2A: "445M", L2An: "453M", L2B: "411M", L2Bn: "418M", L2C: "422M", L2Cn: "430M", polygons: "96K",
  },
};

export function tlsArchiveSize(standId, code) {
  return tlsArchiveSizes[standId]?.[code] ?? null;
}

/**
 * ULS RAW: one Terra campaign folder on Drive (unique copy).
 * Shared flights: ruil+sequoia, lawson_01+lawson_02. Oregon 02 has no ULS.
 */
export const ulsArchiveCampaigns = {
  "250218_251020_ruil_sequoia": {
    folderId: "1e2_j2tybUu7wqvFLN8RjOLnxbTgZ5GH6",
    size: "2.0G",
  },
  "250219_251210_lawson_1_2": {
    folderId: "1dnGynAvNdWTaiSQiKis_WXMvhy6pJXt2",
    size: "14G",
  },
  "250220_251210_oregon_1": {
    folderId: "1CzY-3yIYNCqIjFOw-Lo0KG9YemUiY0c-",
    size: "38G",
  },
  "250221_251211_rauli_01": {
    folderId: "1zvQffCjTHJ1aV6WuV3AORgZ0RYhcVYXS",
    size: "8.6G",
  },
  "250221_251217_rauli_02": {
    folderId: "1LwChtD7PbqaLZ0siw8Ah1UHwhnxCh6L1",
    size: "17G",
  },
  "250221_260105_roble": {
    folderId: "16R3bu8wQ6a_mDmbahIA2jbsy1z-7j_G9",
    size: "25G",
  },
  "250224_251217_tepa": {
    folderId: "1Dj8wHZDPdcQ_yB6WUhcWyzoIWk-b-KH8",
    size: "15G",
  },
  "250225_251218_alerce": {
    folderId: "1punTWs5b55nHboFuuZK7_KiIZzPxRHk6",
    size: "3.2G",
  },
  "250226_251218_experiment": {
    folderId: "1F7X47vavImnwga40ify2p7bOgx6lUnjl",
    size: "8.5G",
  },
  "250226_251218_nativo01": {
    folderId: "1hRExH49F-zAkQSmk5aJnTKk-vODp4E5Z",
    size: "17G",
  },
  "250226_260105_nativo_02": {
    folderId: "1jHsSkHQ-2p4CLJX_pZebW1nuzSXl0Sts",
    size: "13G",
  },
};

/** Catalog stand id → Terra campaign folder name. */
export const ulsArchiveByStandId = {
  ruil: "250218_251020_ruil_sequoia",
  sequoia: "250218_251020_ruil_sequoia",
  lawson_01: "250219_251210_lawson_1_2",
  lawson_02: "250219_251210_lawson_1_2",
  oregon_01: "250220_251210_oregon_1",
  rauli_01: "250221_251211_rauli_01",
  rauli_02: "250221_251217_rauli_02",
  roble: "250221_260105_roble",
  tepa: "250224_251217_tepa",
  alerce: "250225_251218_alerce",
  nativo_01: "250226_251218_nativo01",
  nativo_02: "250226_260105_nativo_02",
  experimento: "250226_251218_experiment",
};

export function ulsArchiveCampaign(standId) {
  return ulsArchiveByStandId[standId] ?? null;
}

/** Drive folder for ULS/{stand}/raw/ (Terra campaign lives inside). */
export const ulsArchiveRawFolderByStandId = {
  ruil: "1nTDMzw6MGeOhJqWfFvcQ95YlUOxvCKRd",
  sequoia: "1JHEWJkxNbUx_YiXz3HY_4V_TG01Xtf_n",
  lawson_01: "1sR27JhytNIPIIiXqCGZnqqDYT9QMMWQi",
  lawson_02: "1CT5Ch0IoZjVgrFDZcyJe5EbI3e1U3tqb",
  oregon_01: "1XG1Ea5if3ts2mjVdcHBZy1kYuHe9zpBH",
  rauli_01: "19aJ-ozrOhlvpewTRCYFT4JYqPhr4BCVM",
  rauli_02: "1V9QXLN6XGM5fYS5__4NL-xdZrtKfLlmv",
  roble: "1r22wjPHhqut5HqILoyoEXL0BHzZiSfqh",
  tepa: "1Euv_YAKEqP-2Bn75uKPLIpaO0yAfEKMe",
  alerce: "1r9St_cYtk-2IzYs1qOO9sGXc43sB3JgC",
  nativo_01: "1yWqgqgFvzIabZY9bLkqZsZp_xh8UGtwp",
  nativo_02: "1n0-gqBcid45bWn44Kc3-G6I5reAE27-g",
  experimento: "1VD0A8yxcRMbeDs2FZftlVKz7BHLLR6Qv",
};

export function ulsArchiveHref(standId) {
  const id = ulsArchiveRawFolderByStandId[standId];
  return id ? `https://drive.google.com/drive/folders/${id}` : null;
}

export function ulsArchivePath(standId) {
  const camp = ulsArchiveCampaign(standId);
  return camp ? `ULS/${standId}/raw/${camp}/` : null;
}

export function ulsArchiveSize(standId) {
  const camp = ulsArchiveCampaign(standId);
  return camp ? ulsArchiveCampaigns[camp]?.size ?? null : null;
}

/** ULS products registered to the TLS cloud, under ULS/{stand}/ on Drive. */
export const ulsArchiveProducts = [
  { code: "REG", path: "registered", hint: "co-registered to TLS" },
  { code: "CLIP", path: "clip", hint: "clipped to plot" },
  { code: "CLIPn", path: "clipn", hint: "CLIP, height above ground" },
];

/** Same shape as mlsArchiveDrive: { standId: { code: driveFile(id) } }. */
export const ulsArchiveDrive = {
  rauli_02: {
    REG: driveFile("1V_Csn-8xb1OJNAmRpGehK5sV1SjAk4Sb"),
    CLIP: driveFile("1s_OOWscSdVBadrwWQMhT603YP96wo9_e"),
    CLIPn: driveFile("1IepbZipzmsrf9gl4f3u-g6c9CAQAZybL"),
  },
  alerce: {
    REG: driveFile("1AwruMHQwS94F-sW3HbXDtdtGDWEKHg6e"),
    CLIP: driveFile("1_IuBprZvDEwwYcPKq2Rl_TIfSTwSBkVc"),
    CLIPn: driveFile("1KJvI3eIQvhnV1f8xtz0TxTCpH6GpBsiE"),
  },
  lawson_01: {
    REG: driveFile("1XCS2IwUCkjUZfzsRBPlcfLl9rxrc8n73"),
    CLIP: driveFile("1BcIGuTDXU0zKQUMBTWeHHMgMX5PXJ0w-"),
    CLIPn: driveFile("1cAATavOTXzmgsO43ZNMEV6vIubJ0u_oM"),
  },
  roble: {
    REG: driveFile("1hwjoZdnzTlk0_bZU-wpB2u_Pxc-ih_Qk"),
    CLIP: driveFile("1nNMoO6N42psjOQ3fjMAPwMeNsqx0WmWA"),
    CLIPn: driveFile("1Hb4BQ0BhBjFg9dD7xscEtpK6YuVG-z3I"),
  },
  tepa: {
    REG: driveFile("1BNNu-SU0Qoo0LOfQhXt07b9MJ6DqiIC0"),
    CLIP: driveFile("1H82e1DJKOk7khPCQhmeQk2mUv9lQzbVe"),
    CLIPn: driveFile("1WaqayapmNHwQsvKX085ZdcZpJarH7p_5"),
  },
  nativo_01: {
    REG: driveFile("1KDJIvDM06wAkqCujtBcCj-QQcUp8om8N"),
    CLIP: driveFile("1SHT59J3mvmW3rO4p5gUDyo3kOl926Drf"),
    CLIPn: driveFile("1_2kJVtCorM62p5CYcBtdMzJdwifpc1CA"),
  },
  experimento: {
    REG: driveFile("1IWRwnIGalWiYoKEiFU04NrGvgbbieIop"),
    CLIP: driveFile("1xiuloOQAEY92GFYEhUZjAG3viAEehGVQ"),
    CLIPn: driveFile("1kug2UoG1S9ZpSuHBkmPJifSejfX9Ff3d"),
  },
  ruil: {
    REG: driveFile("12B58GdKCd1QY1BmV1TZNW-R4YNG1jQN9"),
    CLIP: driveFile("1iJJWrxLWzNLhg55nQy7N18VUxVdamYH0"),
    CLIPn: driveFile("1LQ-r0bns3U-_iukGfbtnsIoIHdCqeBT6"),
  },
  lawson_02: {
    REG: driveFile("1gGY05fsm3y7PlrXDIl8EJmlvbs43GK_L"),
    CLIP: driveFile("11hs8BqqLlJmynZYEVoDtVznJYw_CFCEm"),
    CLIPn: driveFile("1qCEWZFWliC_3QqCEWT2QNRiTnJFUoBUE"),
  },
  oregon_01: {
    REG: driveFile("1onj_eFk7UY3Wf8IEMXvQ69xh2W1GEdEz"),
    CLIP: driveFile("1GNtre2uuAem6fh0PRMmvbPynKN53QECg"),
    CLIPn: driveFile("1895475byZDnGbpzYQzNhLRDCEbQJ01cn"),
  },
};
export const ulsArchiveSizes = {
  rauli_02: { REG: "1.2G", CLIP: "266M", CLIPn: "266M" },
  alerce: { REG: "202M", CLIP: "11M", CLIPn: "11M" },
  lawson_01: { REG: "958M", CLIP: "41M", CLIPn: "41M" },
  roble: { REG: "1.7G", CLIP: "225M", CLIPn: "225M" },
  tepa: { REG: "967M", CLIP: "93M", CLIPn: "93M" },
  nativo_01: { REG: "1.2G", CLIP: "38M", CLIPn: "38M" },
  experimento: { REG: "601M", CLIP: "43M", CLIPn: "43M" },
  ruil: { REG: "104M", CLIP: "8.1M", CLIPn: "8.1M" },
  lawson_02: { REG: "1.1G", CLIP: "33M", CLIPn: "33M" },
  oregon_01: { REG: "2.9G", CLIP: "74M", CLIPn: "74M" },
};

export function ulsProductHref(standId, code) {
  const entry = ulsArchiveDrive[standId]?.[code];
  return entry?.id
    ? `https://drive.google.com/file/d/${entry.id}/view`
    : null;
}

export function ulsProductSize(standId, code) {
  return ulsArchiveSizes[standId]?.[code] ?? null;
}

/** Public R2 development URL (rate-limited; swap for a custom domain later). */
export const r2PublicBase =
  "https://pub-394184f1266c46d1b234a4b7f925fff2.r2.dev";

export function potreeViewerUrl(metadataPath, title, { gui = false } = {}) {
  const metadataUrl = `${r2PublicBase}${metadataPath}`;
  const q = new URLSearchParams({ metadata: metadataUrl });
  if (title) q.set("title", title);
  if (gui) q.set("gui", "1");
  return `${r2PublicBase}/potree-app/index.html?${q.toString()}`;
}

/** Potree clouds of one sensor. Entries without `sensor` are TLS. */
export function potreeClouds(stand, sensor = "TLS") {
  const p = stand?.potree;
  if (!p) return [];
  const list = (Array.isArray(p) ? p : [p]).filter(
    (c) => (c.sensor ?? "TLS") === sensor,
  );
  const ten = list.filter((c) => /10%/.test(c.label));
  return ten.length ? ten : list;
}

export const stages = [
  { id: "raw", label: "raw", hint: "original sensor cloud" },
  { id: "normalized", label: "normalized", hint: "Z = height above ground" },
  { id: "segmented", label: "segmented", hint: "stems / instances" },
];

function sensors(flags) {
  return {
    TLS: Boolean(flags.TLS),
    MLS: Boolean(flags.MLS),
    ULS: Boolean(flags.ULS),
  };
}

export const stands = [
  {
    id: "ruil",
    number: "01",
    name: "Ruil",
    species: "Nothofagus alessandrii",
    group: "broadleaf",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.12,
    scan: { tls: "2025-02-17", mls: "2025-02", uls: "2025-02-18" },
    sizesGb: { tls: 8.8, mls: 0.76, uls: 0.1 },
    stages: { raw: "done", normalized: "done", segmented: "done" },
    files: {
      TLS: [
        "raw/2025-02-17_ruil_0005m_32718.laz",
        "derived/ruil_tls_simplified.laz",
      ],
      MLS: ["raw/ruil.laz"],
      ULS: ["raw/campaign_250218_ruil_sequoia/", "derived/ruil_uls_simplified.laz"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "field plot"],
    experiments: ["3dfin-vs-treex", "reconstruct"],
    potree: [
      {
        label: "TLS curvature thinning 5%",
        metadataPath: "/stands/ruil/curvature05/metadata.json",
      },
      {
        label: "TLS curvature thinning 10%",
        metadataPath: "/stands/ruil/metadata.json",
      },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/ruil/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/ruil/uls/metadata.json" },
    ],
  },
  {
    id: "sequoia",
    number: "02",
    name: "Sequoia",
    species: "Sequoia sempervirens",
    group: "conifer",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    ulsNote: "Same ULS campaign as ruil.",
    areaHa: 0.11,
    scan: { tls: "2025-02-18", mls: "2025-02", uls: "2025-02-18" },
    sizesGb: { tls: 11, mls: 0.76, uls: 0.1 },
    stages: { raw: "done", normalized: "partial", segmented: "todo" },
    files: {
      TLS: ["raw/20250218_sequoia_0005m_32718.laz"],
      MLS: ["raw/Sequoia_Optimized.laz"],
      ULS: ["raw/campaign_250218_ruil_sequoia/"],
    },
    products: ["DTM"],
    experiments: [],
  },
  {
    id: "lawson_01",
    number: "03",
    name: "Lawson 01",
    species: "Chamaecyparis lawsoniana",
    group: "conifer",
    mapName: "lawson",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    ulsNote: "ULS campaign lawson_1_2 (with lawson_02).",
    areaHa: 0.18,
    scan: { tls: "2025-02-18", mls: "2025-02", uls: "2025-02-19" },
    sizesGb: { tls: 8.7, mls: 0.52, uls: 1.1 },
    stages: { raw: "done", normalized: "done", segmented: "done" },
    files: {
      TLS: ["raw/2025-02-18_lawson_01_0005m_32718.laz"],
      MLS: ["raw/lawson_01.laz"],
      ULS: ["raw/campaign_250219_lawson_1_2/", "derived/lawson_1_2_uls.laz"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "field plot"],
    experiments: ["3dfin-vs-treex"],
    potree: [
      {
        label: "TLS curvature thinning 5%",
        metadataPath: "/stands/lawson_01/curvature05/metadata.json",
      },
      {
        label: "TLS curvature thinning 10%",
        metadataPath: "/stands/lawson_01/metadata.json",
      },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/lawson_01/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/lawson_01/uls/metadata.json" },
    ],
  },
  {
    id: "lawson_02",
    number: "04",
    name: "Lawson 02",
    species: "Chamaecyparis lawsoniana",
    group: "conifer",
    mapName: "lawson",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.09,
    scan: { tls: "2025-02-19", mls: "2025-02", uls: "2025-02-19" },
    sizesGb: { tls: 4.1, mls: 0.36, uls: 1.1 },
    stages: { raw: "done", normalized: "done", segmented: "todo" },
    files: {
      TLS: ["raw/2025-02-19_lawson_02_0005m_32718.laz"],
      MLS: ["raw/Lawson2_Optimized.laz"],
      ULS: ["raw/campaign_250219_lawson_1_2/"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "DTM"],
    experiments: [],
    potree: [
      { label: "TLS voxel thinning", metadataPath: "/stands/lawson_02/metadata.json" },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/lawson_02/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/lawson_02/uls/metadata.json" },
    ],
  },
  {
    id: "oregon_01",
    number: "05",
    name: "Oregon 01",
    species: "Pseudotsuga menziesii",
    group: "conifer",
    mapName: "oregon",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.14,
    scan: { tls: "2025-02-20", mls: "2025-02", uls: "2025-02-20" },
    sizesGb: { tls: 7.8, mls: 0.66, uls: 38 },
    stages: { raw: "done", normalized: "partial", segmented: "done" },
    files: {
      TLS: ["raw/2025-02-20_oregon_01_0005m_32718.laz"],
      MLS: ["raw/oregon_01.laz"],
      ULS: ["raw/campaign_250220_oregon_1/"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "field plot"],
    experiments: ["3dfin-vs-treex"],
    potree: [
      {
        label: "TLS curvature thinning 5%",
        metadataPath: "/stands/oregon_01/curvature05/metadata.json",
      },
      {
        label: "TLS curvature thinning 10%",
        metadataPath: "/stands/oregon_01/metadata.json",
      },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/oregon_01/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/oregon_01/uls/metadata.json" },
    ],
  },
  {
    id: "oregon_02",
    number: "06",
    name: "Oregon 02",
    species: "Pseudotsuga menziesii",
    group: "conifer",
    mapName: "oregon",
    sensors: sensors({ TLS: true, MLS: true, ULS: false }),
    areaHa: 0.13,
    scan: { tls: "2025-02-20", mls: "2025-02", uls: null },
    sizesGb: { tls: 8.7, mls: 0.09, uls: 0 },
    stages: { raw: "done", normalized: "todo", segmented: "todo" },
    files: {
      TLS: ["raw/2025-02-20_oregon_02_0005m_32718.laz"],
      MLS: ["raw/Oregon2_Optimized.laz"],
      ULS: [],
    },
    products: [],
    experiments: [],
  },
  {
    id: "roble",
    number: "07",
    name: "Roble",
    species: "Nothofagus obliqua",
    group: "broadleaf",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.42,
    scan: { tls: "2025-02-21", mls: "2025-02", uls: "2025-02-21" },
    sizesGb: { tls: 17, mls: 0.77, uls: 2.0 },
    stages: { raw: "done", normalized: "done", segmented: "done" },
    files: {
      TLS: ["raw/2025-02-21_roble_0005m_32718.laz", "derived/roble_tls_simplified.laz"],
      MLS: ["raw/roble.laz"],
      ULS: ["raw/campaign_250221_roble/", "derived/roble_uls.laz"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "field plot"],
    experiments: ["3dfin-vs-treex"],
    potree: [
      {
        label: "TLS curvature thinning 5%",
        metadataPath: "/stands/roble/curvature05/metadata.json",
      },
      {
        label: "TLS curvature thinning 10%",
        metadataPath: "/stands/roble/metadata.json",
      },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/roble/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/roble/uls/metadata.json" },
    ],
  },
  {
    id: "rauli_01",
    number: "08",
    name: "Rauli 01",
    species: "Nothofagus alpina",
    group: "broadleaf",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.16,
    scan: { tls: "2025-02-21", mls: "2025-02", uls: "2025-02-21" },
    sizesGb: { tls: 7.2, mls: 0.38, uls: 8.6 },
    stages: { raw: "done", normalized: "done", segmented: "todo" },
    files: {
      TLS: ["raw/2025-02-21_rauli_01_0005m_32718.laz"],
      MLS: ["raw/Rauli1_Optimized.laz"],
      ULS: ["raw/campaign_250221_rauli_01/"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "DTM"],
    experiments: [],
  },
  {
    id: "rauli_02",
    number: "09",
    name: "Rauli 02",
    species: "Nothofagus alpina",
    group: "broadleaf",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.2,
    scan: { tls: "2025-02-24", mls: "2025-02", uls: "2025-02-24" },
    sizesGb: { tls: 13, mls: 0.47, uls: 17 },
    stages: { raw: "done", normalized: "done", segmented: "todo" },
    files: {
      TLS: ["raw/2025-02-24_rauli_02_0005m_32718.laz"],
      MLS: ["raw/Rauli2_Optimized.las"],
      ULS: ["raw/campaign_250221_rauli_02/"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "DTM"],
    experiments: [],
    potree: [
      { label: "TLS voxel thinning", metadataPath: "/stands/rauli_02/metadata.json" },
    ],
  },
  {
    id: "tepa",
    number: "10",
    name: "Tepa",
    species: "Laureliopsis philippiana",
    group: "broadleaf",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.19,
    scan: { tls: "2025-02-24", mls: "2025-02", uls: "2025-02-24" },
    sizesGb: { tls: 13, mls: 0.77, uls: 1.1 },
    stages: { raw: "done", normalized: "done", segmented: "partial" },
    files: {
      TLS: ["raw/2025-02-24_tepa_0005m_32718.laz"],
      MLS: ["raw/09_Tepas_Optimized.laz"],
      ULS: ["raw/campaign_250224_tepa/", "derived/tepa_uls.laz"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "field plot"],
    experiments: [],
    potree: [
      {
        label: "TLS curvature thinning 10%",
        metadataPath: "/stands/tepa/metadata.json",
      },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/tepa/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/tepa/uls/metadata.json" },
    ],
  },
  {
    id: "alerce",
    number: "11",
    name: "Alerce",
    species: "Fitzroya cupressoides",
    group: "conifer",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.1,
    scan: { tls: "2025-02-25", mls: "2025-02", uls: "2025-02-25" },
    sizesGb: { tls: 9.6, mls: 0.52, uls: 3.2 },
    stages: { raw: "done", normalized: "todo", segmented: "todo" },
    files: {
      TLS: ["raw/2025-02-25_alerce_0005m_32718.laz"],
      MLS: ["raw/Alerce_Optimized.laz"],
      ULS: ["raw/campaign_250225_alerce/"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "field plot"],
    experiments: [],
    potree: [
      {
        label: "TLS curvature thinning 10%",
        metadataPath: "/stands/alerce/metadata.json",
      },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/alerce/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/alerce/uls/metadata.json" },
    ],
  },
  {
    id: "nativo_01",
    number: "12",
    name: "Native 01",
    species: "mixed native forest",
    group: "mixed",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.22,
    scan: { tls: "2025-02-25", mls: "2025-02", uls: "2025-02-26" },
    sizesGb: { tls: 9.6, mls: 0.53, uls: 1.4 },
    stages: { raw: "done", normalized: "done", segmented: "partial" },
    files: {
      TLS: ["raw/2025-02-25_nativo_01_0005m_32718.laz"],
      MLS: ["raw/Nativo1_Optimized.laz"],
      ULS: ["raw/campaign_250226_nativo01/", "derived/nativo_01_uls.laz"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "DTM"],
    experiments: [],
    potree: [
      { label: "TLS voxel thinning", metadataPath: "/stands/nativo_01/metadata.json" },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/nativo_01/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/nativo_01/uls/metadata.json" },
    ],
  },
  {
    id: "nativo_02",
    number: "13",
    name: "Native 02",
    species: "mixed native forest",
    group: "mixed",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.21,
    scan: { tls: "2025-02-26", mls: "2025-02", uls: "2025-02-26" },
    sizesGb: { tls: 13, mls: 0.57, uls: 13 },
    stages: { raw: "done", normalized: "done", segmented: "todo" },
    files: {
      TLS: ["raw/2025-02-26_nativo_02_0005m_32718.laz"],
      MLS: ["raw/Nativo2_Clean_Optimized.laz"],
      ULS: ["raw/campaign_250226_nativo_02/"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "DTM"],
    experiments: [],
  },
  {
    id: "experimento",
    number: "14",
    name: "Trial plot",
    species: "trial plot",
    group: "trial",
    sensors: sensors({ TLS: true, MLS: true, ULS: true }),
    areaHa: 0.15,
    scan: { tls: "2025-02-26", mls: "2025-02", uls: "2025-02-26" },
    sizesGb: { tls: 11, mls: 5.5, uls: 8.6 },
    stages: { raw: "done", normalized: "done", segmented: "todo" },
    files: {
      TLS: ["raw/2025-02-26_experimento_0005m_32718.laz"],
      MLS: ["raw/experiment/"],
      ULS: ["raw/campaign_250226_experiment/"],
    },
    products: ["RAW", "CLIP", "L1", "L2A", "L2B", "L2C", "DTM"],
    experiments: [],
    potree: [
      { label: "TLS voxel thinning", metadataPath: "/stands/experimento/metadata.json" },
      { sensor: "MLS", label: "MLS co-registered", metadataPath: "/stands/experimento/mls/metadata.json" },
      { sensor: "ULS", label: "ULS co-registered", metadataPath: "/stands/experimento/uls/metadata.json" },
    ],
  },
];

export const experiments = [
  {
    id: "3dfin-vs-treex",
    title: "3DFin vs TreeX",
    kind: "detection comparison",
    stands: ["ruil", "roble", "lawson_01", "oregon_01"],
    path: "data/experiments/research/3dfin-vs-treex/",
    summary:
      "Hungarian matching against field inventory. Voxel / density / curvature thinning. 3DFin and TreeX runs by retention percentage.",
    artifacts: [
      { name: "field_plots/*.gpkg", note: "field ground truth" },
      { name: "runs/thinned/target05–50", note: "LASMASK masks" },
      { name: "runs/3dfin_runs/", note: "72 runs" },
      { name: "runs/treex_runs/", note: "instances + stem CSVs" },
    ],
    figure: "compare-dashboard",
    figureCaption: "3DFin on Ruil, curvature 30%: spatial match, DAP and height vs field.",
  },
  {
    id: "l-systems",
    title: "L-system induction",
    kind: "generative model",
    stands: [],
    path: "data/experiments/research/l-systems/",
    summary:
      "Parameters Θ from TreeQSM QSMs (BioDiv-3DTrees, Fagus sylvatica). Does not yet use Frutillar Reeb graphs.",
    artifacts: [
      { name: "splits/fagus_validqsm_120_30.json", note: "train / held-out" },
      { name: "output/phase2/", note: "empirical histograms" },
    ],
    figure: "lsystems",
    figureCaption: "Held-out Fagus QSM vs a synthetic tree grown from fitted Θ.",
  },
  {
    id: "reconstruct",
    title: "Reeb reconstruction",
    kind: "topology prototype",
    stands: ["ruil"],
    path: "data/experiments/research/reconstruct/",
    summary:
      "Per-tree Reeb-like graph from TLS: voxelize, knn, geodesic scalar, supernodes. One Ruil tree has a GraphML result. The cluster has no batch reconstruction yet — Ruil per-tree crops stopped as unfinished .laz.tmp.",
    artifacts: [
      { name: "ruil_tree_sample.graphml", note: "2267 nodes, 3056 edges" },
      { name: "ruil_tree_sample.json", note: "2.7M pts → 424k voxels · geodesic · 36 levels" },
      { name: "ruil_tree_sample_reeb_*.html", note: "Plotly: knn, trunk, Reeb" },
      { name: "shared/output/individual_tree_points/ruil/", note: "4 unfinished cluster_*.laz.tmp" },
    ],
    figure: "reconstruct",
    figureCaption: "Tilted view (XY stretched) and plan cuts at 7.5 m and 14.6 m. Color is geodesic scalar.",
  },
];

export function standById(id) {
  return stands.find((s) => s.id === id);
}

export function isPublishedStand(id) {
  return Object.hasOwn(tlsArchiveDirByStandId, id);
}

export const publishedStands = stands.filter((s) => isPublishedStand(s.id));

export function sensorCount(stand) {
  return ["TLS", "MLS", "ULS"].filter((k) => stand.sensors[k]).length;
}

export function totals() {
  const list = publishedStands;
  const n = list.length;
  const withAll = list.filter((s) => sensorCount(s) === 3).length;
  const gb = list.reduce(
    (acc, s) => acc + s.sizesGb.tls + s.sizesGb.mls + s.sizesGb.uls,
    0,
  );
  const ready = list.filter((s) => s.stages.segmented === "done").length;
  return { n, withAll, gb: Math.round(gb), ready };
}
