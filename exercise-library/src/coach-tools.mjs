/** Read-only deterministic bridge. The LLM never generates exercise IDs or labels. */
import { SOURCE, EQUIPMENT, GROUPS, MUSCLES, filterExercises } from './core.mjs';
export const toolContracts = Object.freeze({
  searchExercises:{type:'object',properties:{query:{type:'string',maxLength:100},muscle:{type:'string',enum:['',...Object.keys(MUSCLES)]},group:{type:'string',enum:['',...Object.keys(GROUPS)]},equipment:{type:'string',enum:['',...Object.keys(EQUIPMENT)]},limit:{type:'integer',minimum:1,maximum:30}},additionalProperties:false},
  getExercise:{type:'object',properties:{exerciseId:{type:'string',pattern:'^[a-z0-9]+(-[a-z0-9]+)*$'}},required:['exerciseId'],additionalProperties:false}
});
const project=x=>({exerciseId:x.id,name:x.name,aliasesVI:x.aliasesVI,movementGroup:x.set,muscles:x.muscles.map(m=>({name:m.name,labelVI:MUSCLES[m.name],relativeShare:m.share})),equipmentHint:x.equipment,equipmentSource:x.equipmentSource,coachReview:x.reviewStatus,source:SOURCE,frames:x.frames,fps:x.fps,has3D:true,hasMistakeIllustrations:x.mistakes.length>0});
export function createCoachTools(index){
 const byId=new Map(index.map(x=>[x.id,x]));
 return Object.freeze({
  searchExercises(args={}){
   if(!args||typeof args!=='object'||Array.isArray(args))throw Error('Invalid args');
   for(const key of Object.keys(args))if(!['query','muscle','group','equipment','limit'].includes(key))throw Error('Unknown argument: '+key);
   const {query='',muscle='',group='',equipment='',limit=12}=args;
   if(typeof query!=='string'||query.length>100||!Number.isInteger(limit)||limit<1||limit>30||!(muscle===''||Object.hasOwn(MUSCLES,muscle))||!(group===''||Object.hasOwn(GROUPS,group))||!(equipment===''||Object.hasOwn(EQUIPMENT,equipment)))throw Error('Invalid filter');
   const results=filterExercises(index,{query,muscle,group,equipment});
   return {source:SOURCE,total:results.length,results:results.slice(0,limit).map(project),requiresCoachReview:true,
     note:'Catalog matches only, not a personalized exercise prescription. Equipment inferred from title must be verified.'}
  },
  getExercise({exerciseId}={}){
   const x=byId.get(exerciseId);if(!x)return null;
   return {...project(x),mistakeIllustrations:x.mistakes,requiresCoachReview:true,note:'Do not treat relativeShare, inferred equipment or generated poses as measurements or professional validation.'}
  }
 })
}
