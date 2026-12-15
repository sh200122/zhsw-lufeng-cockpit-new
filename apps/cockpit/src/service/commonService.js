import http from '@/utils/request';

export const getByParamTypeCode = (params) => {
  return http.get('/cloud/management/rest/np/param/getByParamTypeCode', { body: params });
};

export const commonService = {
  getPeopleInfoByUserId: (params) => {
    return http.get('/cloud/management/api/v101/userAuth/getUserInfo', { body: params });
  },
  loadOrgTreeByPermission: (params) => {
    return http.get('/cloud/management/rest/np/tenant/dept/loadOrgTreeByPermission', {
      body: { parameters: JSON.stringify(params) },
    });
  },
};
