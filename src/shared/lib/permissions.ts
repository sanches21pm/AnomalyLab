export type Role = 'Administrator'|'Manager'|'Regular User';
export type Permission='view'|'dataset:create'|'experiment:run'|'application:submit'|'settings:manage'|'users:manage';
export const roles:Role[]=['Administrator','Manager','Regular User'];
export const permissionMatrix:Record<Role,Permission[]>={
 Administrator:['view','dataset:create','experiment:run','application:submit','settings:manage','users:manage'],
 Manager:['view','dataset:create','experiment:run','application:submit'],
 'Regular User':['view','application:submit']
};
export function can(role:Role,permission:Permission):boolean{return permissionMatrix[role]?.includes(permission)??false}
export function isRole(value:string):value is Role{return roles.includes(value as Role)}
export function roleForEmail(email:string):Role{const prefix=email.trim().toLowerCase().split('@')[0];return prefix==='admin'?'Administrator':prefix==='manager'?'Manager':'Regular User'}
