<template>
	<z-paging
	ref="paging"
	v-model="list"
	@query="queryList">
	   <view class="main">
	   	<view class="tips">
	   		选中需要分享的链接，在点击右上角“...”进行分享即可
	   	</view>
	   	<view v-for="(item,index) in list" :key="index" @click="choose(index)">
	   		<view class="top-box">
	   			<text>{{ item.username }}</text>
	   			<text>统计：{{ item.openCount }}</text>
	   		</view>
	   		<view :class="[
	   			'item-box',
	   			current == index && 'choose-box'
	   		]" >
	   			<view class="title">{{ item.shareTitle }}</view>
	   			<view class="bottom">
	   				<view class="smalltitle">
	   					{{ item.shareDesic }}
	   				</view>
	   				<image :src="item.shareCover" mode="aspectFill"></image>
	   			</view>
	   		</view>
	   	</view>
	   </view>
	</z-paging>
</template>

<script>
import config from "@/utils/config";

export default {
	props:{
		type:Number,
	},
	data(){
		return {
			list:[],
			current:null,
		}
	},
	created() {
		document.title="分享与统计"
	},
	methods:{
		queryList:function(pageId,pageSize){
			uni.request({
				url:`${config.baseUrl}/Anp/GetCustomShareList?type=${this.type}&pageId=${pageId}&pageSize=${pageSize}`,
				method:"GET",
				success:e => {
					this.$refs.paging.complete(e.data.data.records);
				}
			})
		},
		
		choose:function(index){
			this.current = index;
			const { shareCover,shareDesic,shareTitle,link,id } = this.list[index];
			const share = {
				title:shareTitle,
				desc:shareDesic,
				link:`${window.origin}/m?d=${id}`,
				imgUrl:shareCover
			}
			console.info(share);
			uni.$wx.updateAppMessageShareData(share);
			uni.$wx.updateTimelineShareData(share);
		}
	}
}
</script>

<style lang="scss" scoped>
.main{background-color: #f4f4f4;padding: 0 0 20upx 0;}
.item-box{background-color: #fff;border-radius: 8upx;margin: 0 40upx;
margin-bottom: 40upx;padding: 20upx;border: 2upx solid transparent;box-shadow:  0 0 8upx rgba(0,0,0,.2);}
.bottom{display: flex;justify-content: flex-start; align-items: flex-start;}
.bottom>view{flex: 1;}
.bottom>image{width: 100upx;height: 100upx;margin-left: 20upx;}
.title{font-weight: bold;color: #000;font-size: 28upx;}
.smalltitle{color: #888;font-size: 26upx;margin-top: 16upx;}

.choose-box{border: 2upx solid seagreen;}

.top-box{padding: 10upx 20upx;border-radius: 16upx 16upx 0 0;
display: flex;justify-content: space-between;font-size: 24upx;background-color: seagreen;margin: 0 60upx;color: #fff;}
.tips{font-size: 24upx;background-color: #983730;color: #fff;padding: 16upx 20upx;margin-bottom: 40upx;}

</style>