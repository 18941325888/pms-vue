export default {
  method: ['get', 'delete', 'head', 'options', 'put', 'patch', 'post'],
  //基础url前缀
  baseURL: 'http://192.168.1.121:8080',
  //请求头信息
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  },
  //设置超时时间
  timeout: 10000,
  //携带凭证
  withCredentials: true,
  //返回数据类型
  responseType: 'json'
}
