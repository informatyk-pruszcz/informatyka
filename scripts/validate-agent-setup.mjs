import {readFile,readdir,stat} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {root} from './build-content.mjs';
const require=createRequire(new URL('../tests/package.json',import.meta.url));
const yaml=require('yaml'),toml=require('smol-toml');
const errors=[];
const skillRoot=path.join(root,'.agents/skills');
const names=new Set();
for(const directory of await readdir(skillRoot)) {
  const file=path.join(skillRoot,directory,'SKILL.md'),text=await readFile(file,'utf8');
  const header=text.match(/^---\r?\n([\s\S]+?)\r?\n---/);
  if(!header){errors.push('Missing frontmatter: '+file);continue;}
  const info=yaml.parse(header[1]);
  if(info.name!==directory||!info.description||!/^[a-z0-9-]{1,64}$/.test(info.name)||names.has(info.name))errors.push('Invalid skill: '+file);
  names.add(info.name);
  for(const match of text.matchAll(/\]\(([^)]+)\)/g)) {
    if(/^[a-z]+:\/\//i.test(match[1]))continue;
    try{await stat(path.resolve(path.dirname(file),match[1]));}catch{errors.push('Missing skill reference: '+match[1]);}
  }
}
const agentNames=new Set();
for(const file of await readdir(path.join(root,'.codex/agents'))) {
  if(!file.endsWith('.toml'))continue;
  const agent=toml.parse(await readFile(path.join(root,'.codex/agents',file),'utf8'));
  if(!agent.name||!agent.description||!agent.developer_instructions||agentNames.has(agent.name))errors.push('Invalid agent: '+file);
  if(agent.sandbox_mode)errors.push('Agent cannot set own sandbox: '+file);
  agentNames.add(agent.name);
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
else console.log(`PASS: ${names.size} skills and ${agentNames.size} agent definitions; YAML/TOML and references valid. Discovery in the client is a separate check.`);
