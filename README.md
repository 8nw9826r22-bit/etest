# Winter road, test environment

A place to walk around and judge. There is no car and no driving physics in it. All files sit in one folder.

## Put it online
1. Unzip.
2. On GitHub, make a repository, choose Add file, Upload files, and drag in **all the files** (not the zip, not a folder). There are fewer than 100 and none is over 25 MB.
3. Settings, Pages, Deploy from a branch, `main`, `/ (root)`, Save. The address appears after a minute or two.

Opening index.html by double-click does not work: browsers block it. To try it at home, run `python3 -m http.server` in the folder and open http://localhost:8000.

## Controls
| Key | What it does |
|---|---|
| W A S D or arrows | move |
| Shift | faster |
| Drag | look |
| Right mouse button or Z | zoom |
| Q, E | camera lower, higher |
| F | dash-cam look on or off |
| R | ride along the road, W and S change speed |
| V | fly |
| 1 to 8 | places to look at |
| C | settings: every camera effect by itself, haze, grey surfaces, detail |
| H | hide the text and buttons |

Phone: stick to move, drag to look, buttons for the rest. Hold it sideways. Phones start in Light detail; `?q=full` or `?q=light` at the end of the address forces one.

## What is real and what is made
- **Photographed or scanned (CC0):** the sky, and all the light, which is worked out from that sky; road, ground and bark surfaces; stones, logs, stumps, branches, concrete barriers, grass blades, leaves, dry stalks.
- **Made by code for this scene:** bare trees and bushes (no free scan of a leafless tree was found), birch bark, the apartment blocks (modelled in Blender and rendered to pictures), crash barrier, poles, bridge, river, land.
- **Estimated by eye:** haze, how worn the paint is, camera settings, building sizes. Nothing is copied from a real place or measured from a real dash camera.

## Known weak spots
- Forest floor is flat pictures with loose leaves on top. It looks soft from close up.
- Tufts of grass are crossing flat cards. You can see that from straight above.
- Trees and grass do not move in the wind, apart from a slight sway in the grass.
- Trees further than about 70 m are flat pictures. They can be seen to swap as you approach, most of all when flying.
- Puddles mirror a picture taken once from four spots, so reflections drift when seen from far to one side.
- Twigs and branches are not smeared fully by motion blur, because they are see-through and have no depth of their own.
- Speed on a real graphics card or phone has not been measured.

## Joining it to the driving simulator
`world.js` has no graphics in it. `height(x, z)` gives the ground under a wheel, `cx(z)` the middle of the road, `trees()` where the trunks stand. Axes here: x right, y up, z towards the start. The simulator uses x forward, y left, z up. The physics still needs hills, camber and solid trees and barriers first.

## Sources
Poly Haven and ambientCG publish everything under CC0 (no conditions). The files were fetched from a public GitHub copy of both libraries (github.com/zuujis-cc0), then resized and recoloured. Links lead to the originals.

| Item | Library | Author | Used for | Page |
|---|---|---|---|---|
| asphalt_02 | Poly Haven | Rob Tuytel | road, long cracks | https://polyhaven.com/a/asphalt_02 |
| asphalt_04 | Poly Haven | Jenelle van Heerden, Sergej Majboroda | road | https://polyhaven.com/a/asphalt_04 |
| brown_mud_02 | Poly Haven | Rob Tuytel | ditch and mud | https://polyhaven.com/a/brown_mud_02 |
| concrete_road_barrier_02 | Poly Haven | Amal Kumar | barriers | https://polyhaven.com/a/concrete_road_barrier_02 |
| dead_tree_trunk_02 | Poly Haven | Jenelle van Heerden, Rico Cilliers | logs | https://polyhaven.com/a/dead_tree_trunk_02 |
| dry_branches_medium_01 | Poly Haven | Rico Cilliers | branches | https://polyhaven.com/a/dry_branches_medium_01 |
| dry_decay_leaves | Poly Haven | Amal Kumar | forest floor | https://polyhaven.com/a/dry_decay_leaves |
| fir_sapling_medium | Poly Haven | Rico Cilliers, Rob Tuytel | fir trees (pictures) | https://polyhaven.com/a/fir_sapling_medium |
| forest_leaves_03 | Poly Haven | Dimitrios Savva, Rob Tuytel | forest floor | https://polyhaven.com/a/forest_leaves_03 |
| grass_medium_01 | Poly Haven | Rico Cilliers, Rob Tuytel | grass tufts | https://polyhaven.com/a/grass_medium_01 |
| grass_medium_02 | Poly Haven | Rico Cilliers | grass tufts | https://polyhaven.com/a/grass_medium_02 |
| overcast_soil_puresky | Poly Haven | Jarod Guest, Sergej Majboroda | sky and all the light | https://polyhaven.com/a/overcast_soil_puresky |
| rock_moss_set_01 | Poly Haven | Kless Gyzen | stones | https://polyhaven.com/a/rock_moss_set_01 |
| rocky_trail | Poly Haven | Amal Kumar | shoulder and potholes | https://polyhaven.com/a/rocky_trail |
| rough_concrete | Poly Haven | Dimitrios Savva | concrete | https://polyhaven.com/a/rough_concrete |
| sparse_grass | Poly Haven | Amal Kumar | verge | https://polyhaven.com/a/sparse_grass |
| tarred_gravel | Poly Haven | Dimitrios Savva | road, dark repairs | https://polyhaven.com/a/tarred_gravel |
| tree_stump_01 | Poly Haven | Rob Tuytel | stumps | https://polyhaven.com/a/tree_stump_01 |
| withered_grass | Poly Haven | Charlotte Baglioni | verge | https://polyhaven.com/a/withered_grass |
| Asphalt021 | ambientCG | not named in the list I had | road, crazed | https://ambientcg.com/a/Asphalt021 |
| Bark007 | ambientCG | not named in the list I had | bark | https://ambientcg.com/a/Bark007 |
| Bark012 | ambientCG | not named in the list I had | bark | https://ambientcg.com/a/Bark012 |
| Bark014 | ambientCG | not named in the list I had | base of birch bark | https://ambientcg.com/a/Bark014 |
| Foliage002 | ambientCG | not named in the list I had | dry stalks | https://ambientcg.com/a/Foliage002 |
| LeafSet030 | ambientCG | not named in the list I had | fallen leaves | https://ambientcg.com/a/LeafSet030 |

three.js 0.170.0, MIT licence, see three-LICENSE.txt.
