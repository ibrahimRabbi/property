import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { getCookie } from "cookies-next/client";



export const baseApi = createApi({
    reducerPath: "baseApi",
    baseQuery: fetchBaseQuery({
        //    'https://api.carim.com.au/api/v1'
        // 'https://agent-mamun.sarv.live/api/v1'
        baseUrl: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
        credentials: "include",
        prepareHeaders: (headers) => {
            const token = getCookie('token');
            headers.set("authorization", `Bearer ${token}`);
            // headers.set("Content-Type", "application/json");
        },
    }),
    tagTypes: ["auth", 'referance'],

    endpoints: (builder) => ({

        createReferance: builder.mutation({
            query: (payload) => {
                return {
                    url: '/refer',
                    method: 'POST',
                    body: payload
                }
            }
        }),

        getAgentHistoryWithSearch: builder.query({
            query: ({ name }) => {
                return {
                    url: `/user/agents/with-referral-history?limit=10&keyword=${name}`,
                    method: "GET",

                }
            }
        }),

        assignReciver: builder.mutation({
            query: (payload) => {
                return {
                    url: `/refer/${payload?.referId}/assign`,
                    method: "PATCH",
                    body: payload?.data
                }
            }
        }),

        getAllReference: builder.query({
            query: (queryParam) => {
                return {
                    url: `/refer`,
                    method: "GET",
                    params: queryParam
                }
            }
        }),

        getSingleReference: builder.query({
            query: ({ id }) => {
                return {
                    url: `/refer/${id}`,
                    method: "GET",
                }
            }
        }),

        reciverAcceptRefer: builder.mutation({
            query: (payload) => {
                return {
                    url: `/refer/${payload?.id}/accept`,
                    method: "PATCH",
                    body: payload?.data
                }
            }
        }),
        senderSigneture: builder.mutation({
            query: (payload) => {
                return {
                    url: `/refer/${payload?.id}/confirm`,
                    method: "PATCH",
                    body: payload?.data
                }
            }
        }),
        updateStatus: builder.mutation({
            query: (payload) => {
                return {
                    url: `/refer/${payload?.id}/status`,
                    method: "PATCH",
                    body: payload?.data
                }
            }
        }),

        getAllNotification: builder.query({
            query: () => {
                return {
                    url: `/notification?page=1&limit=11&sortField=createdAt&sortOrder=desc`,
                    method: "GET",
                }
            }
        }),

        connectedList: builder.query({
            query: () => {
                return {
                    url: `/connection/my-connections?page=1`,
                    method: "GET",
                }
            }
        }),

        leadStatus: builder.query({
            query: () => {
                return {
                    url: `/refer/cards`,
                    method: "GET",
                }
            }
        }),

        addConnectList: builder.mutation({
            query: (payload) => {
                return {
                    url: '/connection',
                    method: 'POST',
                    body: payload
                }
            }
        }),
        deleteConnectList: builder.mutation({
            query: (id) => {
                return {
                    url: `/connection/${id}`,
                    method: 'DELETE',

                }
            }
        }),
        getSubscription: builder.query({
            query: () => {
                return {
                    url: `/subscription`,
                    method: 'GET',
                }
            }
        }),





        login: builder.mutation({
            query: (payload) => {
                return {
                    url: `/auth/login`,
                    method: "POST",
                    body: payload
                }
            },
            invalidatesTags: ['auth']
        }),
        signup: builder.mutation({
            query: (payload) => {
                return {
                    url: `/auth/register`,
                    method: "POST",
                    body: payload
                }
            },
            invalidatesTags: ['auth']
        }),

        verifyEmail: builder.mutation({
            query: (otp) => {
                return {
                    url: `/auth/verify-email`,
                    method: "POST",
                    body: otp
                }
            },
            invalidatesTags: ['auth']
        }),
        resendOtp: builder.mutation({
            query: () => {
                return {
                    url: `/auth/resend-otp`,
                    method: "POST",
                }
            },
            invalidatesTags: ['auth']
        }),
        uploadImage: builder.mutation({
            query: (file) => {
                return {
                    url: `/upload`,
                    method: "POST",
                    body: file
                }
            },
            invalidatesTags: ['auth']
        }),
        completedProfile: builder.mutation({
            query: (payload) => {
                return {
                    url: `/user/complete`,
                    method: "PATCH",
                    body: payload
                }
            },
            invalidatesTags: ['auth']
        }),
        getMyProfile: builder.query({
            query: () => {
                return {
                    url: `/user/me`,
                    method: "GET",
                }
            },
            providesTags: ['auth']
        }),
        updateProfile: builder.mutation({
            query: (payload) => {
                return {
                    url: `/user/me`,
                    method: "PATCH",
                    body: payload
                }
            },
            invalidatesTags: ['auth']
        }),
        forgetPassword: builder.mutation({
            query: (payload) => {
                return {
                    url: `/auth/forgot-password`,
                    method: "POST",
                    body: payload
                }
            },
            invalidatesTags: ['auth']
        }),
        resetPassword: builder.mutation({
            query: (payload) => {
                return {
                    url: `/auth/reset-password`,
                    method: "POST",
                    body: payload
                }
            },
            invalidatesTags: ['auth']
        }),
        changePassword: builder.mutation({
            query: (payload) => {
                return {
                    url: `/auth/change-password`,
                    method: "POST",
                    body: payload
                }
            },
            invalidatesTags: ['auth']
        }),
    }),
})


export const { useCreateReferanceMutation, useGetAgentHistoryWithSearchQuery, useAssignReciverMutation, useGetAllReferenceQuery, useGetSingleReferenceQuery, useSignupMutation, useUploadImageMutation, useCompletedProfileMutation, useVerifyEmailMutation, useResendOtpMutation, useLoginMutation, useGetMyProfileQuery, useUpdateProfileMutation, useReciverAcceptReferMutation, useSenderSignetureMutation, useUpdateStatusMutation, useGetAllNotificationQuery, useForgetPasswordMutation, useChangePasswordMutation, useConnectedListQuery, useLeadStatusQuery, useAddConnectListMutation, useDeleteConnectListMutation, useGetSubscriptionQuery } = baseApi