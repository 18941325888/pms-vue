import request from '@/request'

export const lottery = (data) => {
  return request({
    url: '/lottery',
    method: 'post',
    data
  })
}

export const listlotteryname = (data) => {
  return request({
    url: '/lottery/namelist',
    method: 'get',
    data
  })
}

export const listlottery = (data) => {
  return request({
    url: '/lottery/lottery',
    method: 'get',
    data
  })
}

export const createlottery = (data) => {
  return request({
    url: '/lottery/createlottery',
    method: 'post',
    data
  })
}

export const dellottery = (data) => {
  return request({
    url: '/lottery/dellottery',
    method: 'post',
    data
  })
}

export const sumlottery = () => {
  return request({
    url: '/lottery/sum',
    method: 'get'
  })
}

export const updatelottery = (data) => {
  return request({
    url: '/lottery/updatelottery',
    method: 'post',
    data
  })
}
