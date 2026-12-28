const exec= require('child_process')


exec("node --version",(error,stdout,stderr)=>{
if (error) {
    console.log("Execution Error" ,error);
    return;
  }
  if (stderr) {
    console.log("Standard Error:",stderr);
    return;
  }
  console.log(`Output:${stdout}`);
});











