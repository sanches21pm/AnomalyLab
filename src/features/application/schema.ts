import{z}from'zod';
export const researchSchema=z.object({
 applicant:z.string().trim().min(2,'Enter an applicant name'),
 email:z.string().trim().email('Enter a valid email'),
 projectCode:z.string().trim().regex(/^[A-Z]{2,5}-\d{3,5}$/,'Use LAB-2026 format'),
 projectTitle:z.string().trim().min(8,'Enter at least eight characters'),
 domain:z.enum(['Network traffic','IoT sensors','System logs','Tabular data']),
 recordEstimate:z.number().int().min(2000,'At least 2,000 records'),
 usePersonalData:z.boolean(),
 consentDetails:z.string(),
 algorithms:z.array(z.string()).min(1,'Select an algorithm'),
 collaborators:z.array(z.object({name:z.string().trim().min(2,'Name is required')})).min(1),
 accepted:z.boolean().refine(Boolean,'You must accept the declaration')
}).superRefine((data,ctx)=>{if(data.usePersonalData&&data.consentDetails.trim().length<12)ctx.addIssue({code:z.ZodIssueCode.custom,path:['consentDetails'],message:'Describe consent and protection in at least 12 characters'})});
export type ResearchApplication=z.infer<typeof researchSchema>;
export const defaultApplication:ResearchApplication={applicant:'',email:'',projectCode:'',projectTitle:'',domain:'Network traffic',recordEstimate:2000,usePersonalData:false,consentDetails:'',algorithms:['Isolation Forest'],collaborators:[{name:''}],accepted:false};
export const wizardFields=[['applicant','email','projectCode','projectTitle'],['domain','recordEstimate','usePersonalData','consentDetails'],['algorithms','collaborators'],['accepted']] as const;
