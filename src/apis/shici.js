import request from '@/request'

export const addshici = (data) => {
  return request({
    url: '/shici/add',
    method: 'post',
    data
  })
}
