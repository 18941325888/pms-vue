import request from '@/request'

export const createpoint = (data) => {
  return request({
    url: '/point/createpoint',
    method: 'post',
    data
  })
}

export const getpointsbyuid = (data) => {
  return request({
    url: '/point/getpointsbyuid',
    method: 'post',
    data
  })
}

export const countpointswithid = (data) => {
  return request({
    url: '/point/countpointswithid',
    method: 'post',
    data
  })
}

export const delpoint = (data) => {
  return request({
    url: '/point/delpoint',
    method: 'post',
    data
  })
}
