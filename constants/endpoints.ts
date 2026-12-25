const propritiesEndpoint = {
  LIST: "/proprities",
  DETAIL: "/proprities/{id}",
  CREATE: "/proprities/createProprity",
  UPDATE: "/proprities/update-property/{id}",
  TRASH: "/proprities/trash",
  MOVE_TO_TRASH: "/proprities/move-to-trash/{id}",
  RESTORE: "/proprities/restore-from-trash/{id}",
  DELETE: "/proprities/delete-permanently/{id}",
};

const typePropertiesEndpoint = {
  LIST: "/type-properties",
  DETAIL: "/type-properties/{id}",
};

const bannerEndpoint = {
  PUBLIC: "/proprities/banner",
  ALL: "/proprities/AllBanner",
  ENABLE: "/proprities/banners/{id}/enable",
  DISABLE: "/proprities/banners/{id}/disable",
};

const provinceEndpoint = {
  GET_ALL_PROVINCE: "/province",
  GET_DISTRICTS: "/province/{id}/districts",
  GET_WARDS: "/province/district/{id}/wards",
};

const albumEndpoint = {
  CREATE_IMAGES: "/album/createImgList/{id}",
  CREATE_VIDEO: "/album/createVideo/{id}",
  DELETE_MEDIA: "/album/media/{id}",
  DELETE_ALBUM: "/album/{id}",
};

const contentEndpoint = {
  CREATE: "/content/contentProperty",
  DETAIL: "/content/{id}",
};

const commentEndpoint = {
  DETAIL: "/comment/{id}",
  CREATE: "/comment/cmProperties/{id}",
  REPLY: "/comment/reply/{id}",
};

const authEndpoint = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  SEND_RESET_MAIL: "/auth/send_mail_reset_token",
  RESET_PASSWORD: "/auth/reset_pass",
  EXTEND_TOKEN: "/auth/extend-token",
  DETAIL: "/auth/detail",
  CHECK_TOKEN: "/auth/checkToken",
};

const userEndpoint = {
  LIST: "/user/get-all-users",
  CREATE: "/user/createNewUser",
  UPDATE: "/user/UpdateUser/{id}",
  UPDATE_SELF: "/user/updateUserByUser",
  DELETE: "/user/deleteUser/{id}",
};

const contactEndpoint = {
  LIST: "/contact",
  DETAIL: "/contact/{id}",
};

const notificationEndpoint = {
  LIST: "/notification",
  DETAIL: "/notification/{id}",
  READ_ALL: "/notification/read-all",
};

const statsEndpoint = {
  LIST: "/stats",
  OVERVIEW: "/stats/overview",
};

/** "/user/{id}" and 5 become "/user/5" */
const withId = (endpoint: string, id: number | string) =>
  endpoint.replace("{id}", encodeURIComponent(id));

export {
  albumEndpoint,
  authEndpoint,
  bannerEndpoint,
  commentEndpoint,
  contactEndpoint,
  contentEndpoint,
  notificationEndpoint,
  propritiesEndpoint,
  provinceEndpoint,
  statsEndpoint,
  typePropertiesEndpoint,
  userEndpoint,
  withId,
};
