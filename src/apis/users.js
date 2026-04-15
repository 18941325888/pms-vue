import request from '@/request'

export const getfamilyuser = (data) => {
  return request({
    url: 'users/getfamilyuser',
    method: 'post',
    data
  })
}

export const getuserwithid = (data) => {
  return request({
    url: 'users/getuserwithid',
    method: 'post',
    data
  })
}
