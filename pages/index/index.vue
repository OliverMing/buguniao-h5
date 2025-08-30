<template>
	<view>
		<CustomList v-if="showList" :type="type"></CustomList>
		<!-- 文章 -->
		<Content v-if="showContent" :content="content" />
	</view>
</template>

<script>
import wx from '@/utils/wx'
import CustomList from './CustomList'
import Content from './Content'
import config from '@/utils/config'

export default {
	components:{
		CustomList,
		Content
	},
	data() {
		return {
			showList: false,
			showContent:false,
			content:null,
			type:0, //0：二维码 1：文章 
		}
	},
	onLoad({ type,d }) {
		wx.initWxConfig(true);
		if(type){
			switch(type){
				case "custom":this.type = 0;break;
				case "content":this.type = 1;break;
			}
			this.showList = true;
		}else if(d){
			uni.showLoading({
				title:'加载中'
			});
			uni.request({
				url:`${config.baseUrl}/Anp/StaticitcsCustom`,
				method:'POST',
				data:{ id:Number(d) },
				success:({ data }) => {
					setTimeout(() => {
						uni.hideLoading();
					},300)
					if(data.data){
						if(data.data.type == 0) location.replace(data.data.link);
						else {
							this.content = data.data;
							this.showContent = true;
						}
					}
				},
				fail() {
					window.close();
				}
			})
			
			
		}
	},
	methods: {
		
	}
}
</script>

<style>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
