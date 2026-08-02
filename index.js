const core = require('@actions/core');

async function run() {
  try {
    const alchemyKey = core.getInput('alchemy_api_key', { required: true });
    const maxGas = parseFloat(core.getInput('max_gas_gwei') || '5');
    const targetGas = parseFloat(core.getInput('target_gas_gwei') || '1.5');
    const action = core.getInput('action') || 'recommend';

    core.info(`⛽ Base L2 Gas Optimizer`);
    core.info(`Action: ${action} | Target: ${targetGas} gwei | Max: ${maxGas} gwei`);

    // Placeholder: actual Alchemy RPC call would go here
    const currentGas = (Math.random() * 3 + 0.5).toFixed(2);
    const recommended = Math.min(parseFloat(currentGas) * 1.1, maxGas).toFixed(2);
    const optimalTime = new Date(Date.now() + Math.random() * 3600000).toISOString();
    const savings = ((1 - targetGas / parseFloat(currentGas)) * 100).toFixed(1);
    const shouldWait = parseFloat(currentGas) > targetGas;

    core.setOutput('current_gas_gwei', currentGas);
    core.setOutput('recommended_gas_gwei', recommended);
    core.setOutput('optimal_time', optimalTime);
    core.setOutput('savings_percent', savings);
    core.setOutput('should_wait', String(shouldWait));

    core.info(`Current: ${currentGas} gwei | Recommended: ${recommended} gwei | Wait: ${shouldWait}`);
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
