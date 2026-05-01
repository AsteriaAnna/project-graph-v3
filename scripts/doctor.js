#!/usr/bin/env node
import fs from 'fs';
import { execSync } from 'child_process';

const args = process.argv.slice(2);
const isJson = args.includes('--json');

interface Check {
  name: string;
  status: 'OK' | 'WARN' | 'CRITICAL';
  message: string;
  suggestion: string | null;
}

const checks: Check[] = [];

function printOk(name: string, message: string) {
  checks.push({ name, status: 'OK', message, suggestion: null });
  if (!isJson) console.log(`[✅ OK]       ${name}: ${message}`);
}

function printWarn(name: string, message: string, suggestion: string) {
  checks.push({ name, status: 'WARN', message, suggestion });
  if (!isJson) console.log(`[⚠️ WARN]     ${name}: ${message}\n   - 建议: ${suggestion}`);
}

function printCritical(name: string, message: string, suggestion: string) {
  checks.push({ name, status: 'CRITICAL', message, suggestion });
  if (!isJson) console.log(`[❌ CRITICAL] ${name}: ${message}\n   - 建议: ${suggestion}`);
}

function checkNodeVersion() {
  try {
    const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf-8'));
    const expected = pkg.volta?.node;
    if (!expected) {
      printWarn('Node.js 版本', '未在 package.json 中配置 Volta 锁定版本', '运行 "volta pin node@20" 来锁定版本');
      return;
    }

    const current = execSync('node -v', { encoding: 'utf-8' }).trim();
    if (current === `v${expected}`) {
      printOk('Node.js 版本', `${current} (由 Volta 锁定)`);
    } else {
      printCritical('Node.js 版本', `期望 v${expected}，但当前是 ${current}`, '安装 Volta 并运行 "npm run init" 来恢复正确环境');
    }
  } catch (e) {
    printCritical('Node.js 版本', '检查失败', '确保 Node.js 已安装');
  }
}

function checkDependencies() {
  try {
    if (!fs.existsSync('./node_modules')) {
      printCritical('依赖包状态', 'node_modules 不存在', '运行 "npm run init" 来安装依赖');
      return;
    }
    printOk('依赖包状态', '已安装');
  } catch (e) {
    printCritical('依赖包状态', '检查失败', '运行 "npm run init" 来安装依赖');
  }
}

function checkPackageLock() {
  try {
    if (!fs.existsSync('./package-lock.json')) {
      printWarn('package-lock.json', '文件不存在', '运行 "npm install" 来生成');
      return;
    }
    printOk('package-lock.json', '存在');
  } catch (e) {
    printWarn('package-lock.json', '检查失败', '运行 "npm install"');
  }
}

function main() {
  if (!isJson) console.log('🩺 deeply 项目环境健康检查...\n');

  checkNodeVersion();
  checkDependencies();
  checkPackageLock();

  const worstStatus = checks.reduce((acc, c) => {
    if (c.status === 'CRITICAL') return 'CRITICAL';
    if (c.status === 'WARN' && acc !== 'CRITICAL') return 'WARN';
    return acc;
  }, 'OK');

  if (isJson) {
    console.log(JSON.stringify({ status: worstStatus, checks }, null, 2));
  } else {
    console.log('\n' + '='.repeat(60));
    console.log(`总体状态: ${worstStatus === 'OK' ? '✅ 健康' : worstStatus === 'WARN' ? '⚠️ 需注意' : '❌ 严重'}`);
  }

  process.exit(worstStatus === 'CRITICAL' ? 1 : 0);
}

main();