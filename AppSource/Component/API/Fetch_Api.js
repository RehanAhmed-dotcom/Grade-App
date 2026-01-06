const baseUrl = 'https://intechsol-developer.co/fluid/api/';

const AllPostApi = async(payload)=>{
console.log('payload',payload)

  try{
    const request = baseUrl + `${payload.url}`
    const response =await fetch(request,{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type' :'application/json',
      },
      body:JSON.stringify(payload)

    })
    const json = await response.json()
    return json

  }catch(error){
    console.error(error)
  }
}
const  AllGetAPI= async (payload,data) => {

  try {
    const request = baseUrl + `${payload.url}`;
    const response = await fetch(request, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body:data,
    });
    const json = await response.json();
    return json;
  } catch (error) {
    console.error(error);
  }
};
const  AllGetAPIs2= async (payload,data) => {

  try {
    const request = baseUrl + `${payload.url}`;
    const response = await fetch(request, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body:data,
    });
    const json = await response.json();
    return json;
  } catch (error) {
    console.error(error);
  }
};

const  UpdateApi= async (payload,data) => {

  try {
    const request = baseUrl + `${payload.url}`;
    const response = await fetch(request, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body:data,
    });
    const json = await response.json();
    return json;
  } catch (error) {
    console.error(error);
  }
};

const AllPost = async(payload,data)=>{
  console.log('datsdfghjkrtyuia',data)
  console.log('payload',payload)
  try{
    const request = baseUrl + `${payload.url}`
    const response = await fetch(request,{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type' :'multipart/form-data',
      },
      body:data

    })
    const json = await response.json()
    return json

  }catch(error){
    console.error(error)
  }
}



export {
AllPostApi,
AllGetAPI,
AllPost,
UpdateApi,
AllGetAPIs2,


};

