import * as aws from '@pulumi/aws'

new aws.s3.Bucket('test', { bucket: 'test-bucket' })
