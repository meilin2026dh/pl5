import {quarticDistinctQuadratics} from './quartic_factorization_v4025.mjs';
import {quarticAsset,buildQuarticAsset,openQuarticAsset,auditAsset} from './quartic_asset_v4026.mjs';
if(quarticAsset.hex!==buildQuarticAsset())throw Error('frozen asset drift');
openQuarticAsset(quarticAsset);
const evidence=auditAsset(quarticDistinctQuadratics);
if(JSON.stringify(evidence)!==JSON.stringify({"classification":"INTERNAL/AI_AUTHORED","id":"V410_010","version":1,"residueCells":3125,"positiveResidues":180,"payloadBytes":391,"fullMaskBytes":12500,"hexChars":782,"checks":100000,"K":5760,"complementK":94240,"rejects":13}))throw Error('asset evidence drift');
console.log(JSON.stringify(evidence));
