import axios from 'axios'
import config from './config'
import { ElMessage } from 'element-plus'
import { renew_access } from '@/apis/login'
import router from '@/router'

let updateTokenTag = true
let requestArr = []

const refreshTokenHandle = async (response, axios) => {
  // console.log(response)
  const config = response.config
  if (updateTokenTag) {
    // console.log('正在刷新短token')
    updateTokenTag = false
    const config = response.config
    //获取刷新token
    const token = localStorage.getItem('pms_refresh_token')
    try {
      //刷新token
      const res = await renew_access(Object({ refresh_token: token }))

      if (res.status === 200) {
        //设置token
        // setToken(res.data.accessToken, res.data.refreshToken)
        localStorage.setItem('pms_token', res.data.access_token)
        // 执行完更新操作,重新执行未执行请求
        requestArr.forEach((execute) => execute())
        // 置空队列数组
        requestArr = []
        config.headers['Authorization'] = `Bearer ${localStorage.getItem('pms_token')}`

        // console.log('token刷新成功')

        return axios(config)
      } else {
        // console.log('token刷新失败')
        requestArr = []
        localStorage.clear()
        ElMessage({
          message: '登录超时，请重新登录。',
          type: 'error',
          showClose: true
        })
        router.push('/login')
      }
      // 这里是第一次执行进入更新token的接口继续往下执行
    } catch {
      localStorage.clear()
      ElMessage({
        message: '登录超时，请重新登录。',
        type: 'error',
        showClose: true
      })
      router.push('/login')
    } finally {
      updateTokenTag = true
    }
  } else {
    // 通过异步将并行的接口加入队列中，等上面更新完token接口再执行队列
    return new Promise((resolve) => {
      // 用函数的方式将相应数据resolve出去，执行函数就能得到响应结果
      requestArr.push(() => {
        return resolve(axios(config))
      })
    })
  }
  return response
}

export default function request(options) {
  return new Promise((resolve, reject) => {
    const instance = axios.create({ ...config })

    // request 请求拦截器
    instance.interceptors.request.use(
      (config) => {
        if (config.url.includes('/upload/')) {
          config.headers['Content-Type'] = 'multipart/form-data'
        }
        config.headers['Authorization'] = `Bearer ${localStorage.getItem('pms_token')}`
        return config
      },
      (err) => {
        console.log(err)
        reject(err)
      }
    )

    // response 响应拦截器
    instance.interceptors.response.use(
      async (response) => {
        // console.log(response.data, response.config.url)
        // console.log(response.data.code, response.data.msg)

        if (response?.response?.status === 401) {
          return refreshTokenHandle(response, axios)
        }

        return response
      },
      async (err) => {
        if (err.response.config.url == 'tokens/renew_access' && err.response.status === 401) {
          localStorage.clear()
          ElMessage({
            message: '登录超时，请重新登录。',
            type: 'error',
            showClose: true
          })
          router.push('/login')
        }
        if (err.response.status === 401) {
          return refreshTokenHandle(err.response, axios)
        }
        reject(err)
      }
    )
    instance(options)
      .then((res) => {
        if (res.status === 200) {
          resolve(res)
        } else {
          ElMessage({
            message: res || '操作失败',
            type: 'error',
            showClose: true
          })
          reject(res)
        }
      })
      .catch((error) => {
        reject(error)
      })
  })
}
