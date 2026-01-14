import axios from 'axios'

export const commonAPI=async (httpMethod,url,reqbody,reqHeader)=>{
reqConfig={
method:httpMethod,
url,
data:reqbody,
header:reqHeader?reqHeader:'Content-type: application/json'
}
return await axios(reqConfig).then((res)=>res).catch((err)=>err)
}