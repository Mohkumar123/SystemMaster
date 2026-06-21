function getEnvironmentInfo() {
  const env = process.env;
  return {
    'PATH': env.PATH || 'Not Available',
    'NODE_ENV': env.NODE_ENV || 'Not Available',
    'HOME': env.HOME || env.USERPROFILE || 'Not Available',
    'USERPROFILE': env.USERPROFILE || 'Not Available',
    'TEMP': env.TEMP || env.TMP || 'Not Available',
    'USERNAME': env.USERNAME || 'Not Available',
    'COMPUTERNAME': env.COMPUTERNAME || 'Not Available',
    'SHELL': env.SHELL || env.ComSpec || 'Not Available',
    'LANG': env.LANG || 'Not Available',
    'JAVA_HOME': env.JAVA_HOME || 'Not Available',
    'NVM_HOME': env.NVM_HOME || 'Not Available'
  };
}

function getFilteredEnvironmentInfo() {
  const important = ['PATH','NODE_ENV','HOME','USERPROFILE','TEMP','USERNAME','COMPUTERNAME','SHELL','LANG','JAVA_HOME','NVM_HOME'];
  const env = process.env;
  const result = {};
  important.forEach(key => {
    result[key] = env[key] || 'Not Available';
  });
  return result;
}

module.exports = { getEnvironmentInfo, getFilteredEnvironmentInfo };