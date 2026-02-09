#!/usr/bin/env node

/**
 * 环境检查脚本
 * 检查包管理器、Node.js 版本和 pnpm 版本
 */

// 检查包管理器
function checkPackageManager() {
  // 如果直接运行脚本（非 preinstall 钩子），跳过包管理器检查
  if (!process.env.npm_execpath && !process.env.npm_config_user_agent) {
    console.log('⚠️  警告: 未在安装环境中运行，跳过包管理器检查');
    return;
  }
  
  const execPath = process.env.npm_execpath || '';
  const userAgent = process.env.npm_config_user_agent || '';
  
  // 多种方式检测 pnpm
  const isPnpm = 
    execPath.includes('pnpm') || 
    execPath.includes('pnpm.cjs') ||
    execPath.includes('pnpm.exe') ||
    userAgent.includes('pnpm') ||
    process.env.PNPM_HOME ||
    process.env.PNPM_REGISTRY;
  
  if (!isPnpm) {
    console.error('\n❌ 错误: 请使用 pnpm 安装依赖');
    console.error(`   当前使用的包管理器: ${execPath || userAgent || '未知'}`);
    console.error('   安装命令: pnpm install\n');
    process.exit(1);
  }
}

// 简单的版本比较函数（不依赖 semver）
function compareVersion(version, minVersion, maxVersion) {
  const v = parseVersion(version);
  const min = parseVersion(minVersion);
  const max = maxVersion ? parseVersion(maxVersion) : null;
  
  // 比较最小版本
  if (compareVersionNumbers(v, min) < 0) {
    return false;
  }
  
  // 比较最大版本（如果提供）
  if (max && compareVersionNumbers(v, max) >= 0) {
    return false;
  }
  
  return true;
}

function parseVersion(version) {
  // 移除 'v' 前缀
  const clean = version.replace(/^v/, '');
  // 分割版本号
  const parts = clean.split('.').map(Number);
  // 确保至少有 3 个部分
  while (parts.length < 3) {
    parts.push(0);
  }
  return parts;
}

function compareVersionNumbers(v1, v2) {
  for (let i = 0; i < 3; i++) {
    if (v1[i] < v2[i]) return -1;
    if (v1[i] > v2[i]) return 1;
  }
  return 0;
}

// 检查 Node.js 版本
function checkNodeVersion() {
  const nodeVersion = process.version;
  const requiredMin = '20.19.0';
  const requiredMax = '21.0.0';
  
  if (!compareVersion(nodeVersion, requiredMin, requiredMax)) {
    console.error('\n❌ 错误: Node.js 版本不符合要求');
    console.error(`   当前版本: ${nodeVersion}`);
    console.error(`   要求版本: >= ${requiredMin} < ${requiredMax}\n`);
    process.exit(1);
  }
}

// 检查 pnpm 版本
function checkPnpmVersion() {
  const { execSync } = require('child_process');
  
  try {
    const pnpmVersion = execSync('pnpm --version', { encoding: 'utf8' }).trim();
    const requiredMin = '9.0.0';
    const requiredMax = '10.0.0';
    
    if (!compareVersion(pnpmVersion, requiredMin, requiredMax)) {
      console.error('\n❌ 错误: pnpm 版本不符合要求');
      console.error(`   当前版本: ${pnpmVersion}`);
      console.error(`   要求版本: >= ${requiredMin} < ${requiredMax}\n`);
      process.exit(1);
    }
  } catch (e) {
    console.error('\n❌ 错误: 无法检测 pnpm 版本');
    console.error(`   错误信息: ${e.message}\n`);
    process.exit(1);
  }
}

// 执行所有检查
try {
  checkPackageManager();
  checkNodeVersion();
  checkPnpmVersion();
  // 只在 preinstall 钩子中显示成功消息
  if (process.env.npm_execpath || process.env.npm_config_user_agent) {
    console.log('✅ 环境检查通过');
  }
} catch (error) {
  console.error('\n❌ 环境检查失败:', error.message);
  process.exit(1);
}

