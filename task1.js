/*Create systemInfo.js:

✔ Log CPU info
✔ Log Free RAM
✔ Log OS type
✔ Log Home directory
✔ Save all info into a file inside /logs/system-info.json
*/
import os from "os";
import file from "fs";
import path from "path";
 const SystemInfo={
    cpu_information:os.cpus(),
    free_memory:os.freemem(),
    Os_type:os.type(),
    Home_Directory:os.homedir(),
}
const jsonString=JSON.stringify(SystemInfo, null, 2)

const filePath=path.join("logs","system-info.json")
file.mkdirSync("logs", { recursive: true })

const Write_File=file.writeFile(filePath,jsonString,"utf-8",(err)=>{
    if(err){
        console.error(err);
    }else{
        console.log("All the Information is Saved")
    }
    console.log(Write_File);
    });